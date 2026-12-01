import { cookies } from "next/headers";
import { readDb, toPublicUser, updateDb } from "@/lib/db";
import {
  checkRateLimit,
  hashPassword,
  isValidEmail,
  makeCode,
  sanitizeEmail,
  sanitizeText,
  signSessionToken,
} from "@/lib/security";
import { SESSION_COOKIE_NAME } from "@/lib/auth";
import { UserRecord } from "@/lib/types";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`register:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many registration requests. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = sanitizeText(body.name, 80);
  const email = sanitizeEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";
  const collegeOrOrg = sanitizeText(body.collegeOrOrg, 120) || "Independent Builder";
  const city = sanitizeText(body.city, 60) || "India";
  const educationStage = sanitizeText(body.educationStage, 60) || "College Student";
  const careerGoals = sanitizeText(body.careerGoals, 240) || "Build speaking confidence and leadership skills.";
  const interests = Array.isArray(body.interests)
    ? body.interests.map((x) => sanitizeText(x, 40)).filter(Boolean).slice(0, 8)
    : ["Public Speaking", "Leadership"];
  const skills = Array.isArray(body.skills)
    ? body.skills.map((x) => sanitizeText(x, 40)).filter(Boolean).slice(0, 8)
    : ["Communication"];
  const publicProfileConsent = Boolean(body.publicProfileConsent);

  if (name.length < 2 || !isValidEmail(email) || password.length < 8) {
    return Response.json(
      {
        error:
          "Name (min 2 chars), valid email, and password (min 8 chars) are required.",
      },
      { status: 400 }
    );
  }

  const existing = readDb().users.find((u) => u.email.toLowerCase() === email);
  if (existing) {
    return Response.json(
      { error: "An account with this email already exists." },
      { status: 409 }
    );
  }

  const newUser: UserRecord = {
    id: `usr-${Date.now().toString(36)}`,
    name,
    email,
    passwordHash: hashPassword(password),
    role: "member",
    collegeOrOrg,
    city,
    educationStage,
    interests,
    skills,
    careerGoals,
    preferredOpportunities: ["Competition", "Fluency", "Leadership"],
    streakRank: "Newcomer",
    streakWins: 0,
    passportCode: makeCode("IUP-PASS"),
    publicProfileConsent,
    bio: `${educationStage} from ${city} exploring InteractUp initiatives.`,
    seeking: "Peer circles, speaking cohorts & competitions",
    bookmarks: [],
    savedEvents: [],
    createdAt: new Date().toISOString(),
  };

  await updateDb((db) => {
    db.users.push(newUser);
    db.milestones.push({
      id: `ms-${Date.now().toString(36)}`,
      userId: newUser.id,
      title: "InteractUp Nexus Member Onboarding Completed",
      category: "Leadership",
      verificationStatus: "verified",
      credentialCode: newUser.passportCode,
      issuer: "InteractUp Nexus Onboarding",
      dateISO: new Date().toISOString().slice(0, 10),
      points: 50,
      notes: "Activated Youth Growth Passport and joined the community.",
    });
  });

  const token = signSessionToken({
    sub: newUser.id,
    email: newUser.email,
    role: newUser.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });

  return Response.json({ user: toPublicUser(newUser) }, { status: 201 });
}

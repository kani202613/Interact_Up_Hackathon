import { getSessionUser, requireUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { checkRateLimit, sanitizeText } from "@/lib/security";
import { CommunityReport } from "@/lib/types";

export async function GET() {
  const db = readDb();
  // Privacy protection: ONLY return users who explicitly opted in via publicProfileConsent
  const peers = db.users
    .filter((u) => u.publicProfileConsent)
    .map((u) => ({
      id: u.id,
      name: u.name,
      role: u.role,
      collegeOrOrg: u.collegeOrOrg,
      city: u.city,
      educationStage: u.educationStage,
      interests: u.interests,
      skills: u.skills,
      streakRank: u.streakRank,
      bio: u.bio,
      seeking: u.seeking,
    }));

  const currentUser = await getSessionUser();
  return Response.json({
    peers,
    myConsent: currentUser?.publicProfileConsent ?? false,
  });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`report:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  const auth = await requireUser();
  if (auth.error) return auth.error;

  let body: { targetUserId?: unknown; reason?: unknown; details?: unknown };
  try {
    body = (await req.json()) as {
      targetUserId?: unknown;
      reason?: unknown;
      details?: unknown;
    };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const targetUserId = sanitizeText(body.targetUserId, 60);
  const reason = sanitizeText(body.reason, 80);
  const details = sanitizeText(body.details, 400);

  if (!targetUserId || reason.length < 3 || details.length < 10) {
    return Response.json(
      { error: "Target user, reason, and details (min 10 chars) are required." },
      { status: 400 }
    );
  }

  const db = readDb();
  const target = db.users.find((u) => u.id === targetUserId);
  if (!target) {
    return Response.json({ error: "Target profile not found." }, { status: 404 });
  }

  const report: CommunityReport = {
    id: `rep-${Date.now().toString(36)}`,
    reporterId: auth.user.id,
    reporterName: auth.user.name,
    targetUserId: target.id,
    targetName: target.name,
    reason,
    details,
    status: "open",
    createdAt: new Date().toISOString(),
  };

  await updateDb((state) => {
    state.reports.unshift(report);
  });

  return Response.json({ report }, { status: 201 });
}

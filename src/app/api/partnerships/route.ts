import { NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import {
  checkRateLimit,
  isValidEmail,
  makeCode,
  sanitizeEmail,
  sanitizeText,
} from "@/lib/security";
import { PartnershipInquiry } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const ref = req.nextUrl.searchParams.get("ref")?.trim();

  if (ref) {
    const match = db.partnerships.find(
      (p) => p.referenceId.toLowerCase() === ref.toLowerCase()
    );
    if (!match) {
      return Response.json({ found: false, inquiry: null });
    }
    return Response.json({
      found: true,
      inquiry: {
        referenceId: match.referenceId,
        orgName: match.orgName,
        orgType: match.orgType,
        interestArea: match.interestArea,
        status: match.status,
        cohortSize: match.cohortSize,
        durationDays: match.durationDays,
        estimatedBudgetInr: match.estimatedBudgetInr,
        createdAt: match.createdAt,
      },
    });
  }

  const user = await getSessionUser();
  if (!user) {
    return Response.json({ inquiries: [] });
  }

  if (user.role === "admin") {
    return Response.json({ inquiries: db.partnerships });
  }

  return Response.json({
    inquiries: db.partnerships.filter(
      (p) => p.contactEmail.toLowerCase() === user.email.toLowerCase()
    ),
  });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`partner:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const orgName = sanitizeText(body.orgName, 120);
  const orgType =
    (sanitizeText(body.orgType, 40) as PartnershipInquiry["orgType"]) ||
    "College / University";
  const contactName = sanitizeText(body.contactName, 80);
  const contactEmail = sanitizeEmail(body.contactEmail);
  const phone = sanitizeText(body.phone, 30);
  const city = sanitizeText(body.city, 60) || "India";
  const interestArea =
    sanitizeText(body.interestArea, 100) || "Campus & Institutional Partnership";
  const message = sanitizeText(body.message, 600);
  const cohortSize = body.cohortSize ? Number(body.cohortSize) : undefined;
  const durationDays = body.durationDays ? Number(body.durationDays) : undefined;
  const estimatedBudgetInr =
    cohortSize && durationDays ? cohortSize * durationDays * 3000 : undefined;

  if (
    orgName.length < 2 ||
    contactName.length < 2 ||
    !isValidEmail(contactEmail) ||
    message.length < 10
  ) {
    return Response.json(
      {
        error:
          "Organization name, contact name, valid email, and inquiry details (min 10 chars) are required.",
      },
      { status: 400 }
    );
  }

  const inquiry: PartnershipInquiry = {
    id: `prt-${Date.now().toString(36)}`,
    referenceId: makeCode("IUP-PRT"),
    orgName,
    orgType,
    contactName,
    contactEmail,
    phone,
    city,
    interestArea,
    cohortSize,
    durationDays,
    estimatedBudgetInr,
    message,
    status: "received",
    createdAt: new Date().toISOString(),
  };

  await updateDb((db) => {
    db.partnerships.unshift(inquiry);
  });

  return Response.json({ inquiry }, { status: 201 });
}

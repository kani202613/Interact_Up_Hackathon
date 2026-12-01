import { NextRequest } from "next/server";
import { getSessionUser, requireRole, requireUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { makeCode, sanitizeText } from "@/lib/security";
import { PassportMilestone } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const verifyCode = req.nextUrl.searchParams.get("verify")?.trim();

  // Public credential verification lookup
  if (verifyCode) {
    const match = db.milestones.find(
      (m) => m.credentialCode.toLowerCase() === verifyCode.toLowerCase()
    );
    if (!match) {
      return Response.json({ found: false, milestone: null });
    }
    const owner = db.users.find((u) => u.id === match.userId);
    return Response.json({
      found: true,
      milestone: {
        title: match.title,
        category: match.category,
        verificationStatus: match.verificationStatus,
        credentialCode: match.credentialCode,
        issuer: match.issuer,
        dateISO: match.dateISO,
        points: match.points,
        holderName: owner?.name ?? "InteractUp Builder",
      },
    });
  }

  const user = await getSessionUser();
  if (!user) {
    // Provide sample public view for unauthenticated visitors exploring demo passport
    const demoMilestones = db.milestones.filter((m) => m.userId === "usr-student-1");
    const demoDiagnostics = db.diagnostics.filter((d) => d.userId === "usr-student-1");
    return Response.json({
      isDemoPreview: true,
      milestones: demoMilestones,
      diagnostics: demoDiagnostics,
    });
  }

  return Response.json({
    isDemoPreview: false,
    user,
    milestones: db.milestones.filter((m) => m.userId === user.id),
    diagnostics: db.diagnostics.filter((d) => d.userId === user.id),
  });
}

export async function POST(req: Request) {
  const auth = await requireUser();
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = sanitizeText(body.title, 120);
  const category =
    (sanitizeText(body.category, 30) as PassportMilestone["category"]) ||
    "Leadership";
  const notes = sanitizeText(body.notes, 280);

  if (title.length < 4) {
    return Response.json(
      { error: "Milestone title (min 4 characters) is required." },
      { status: 400 }
    );
  }

  // Self-logged entries are strictly tagged "self-reported" until admin verified
  const milestone: PassportMilestone = {
    id: `ms-${Date.now().toString(36)}`,
    userId: auth.user.id,
    title,
    category,
    verificationStatus: "self-reported",
    credentialCode: makeCode("SELF-LOG"),
    issuer: "Self-Reported by Member (Pending Chapter Verification)",
    dateISO: new Date().toISOString().slice(0, 10),
    points: 40,
    notes: notes || "Logged via Youth Growth Passport.",
  };

  await updateDb((db) => {
    db.milestones.unshift(milestone);
  });

  return Response.json({ milestone }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["admin"]);
  if (auth.error) return auth.error;

  let body: { milestoneId?: unknown };
  try {
    body = (await req.json()) as { milestoneId?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const milestoneId = sanitizeText(body.milestoneId, 60);
  const updated = await updateDb((db) => {
    const ms = db.milestones.find((m) => m.id === milestoneId);
    if (!ms) return null;
    ms.verificationStatus = "verified";
    ms.credentialCode = makeCode("IUP-VER");
    ms.issuer = `Verified by ${auth.user.name} (InteractUp Core)`;
    ms.points = Math.max(ms.points, 120);
    return ms;
  });

  if (!updated) {
    return Response.json({ error: "Milestone not found." }, { status: 404 });
  }
  return Response.json({ milestone: updated });
}

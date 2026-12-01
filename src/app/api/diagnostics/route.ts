import { getSessionUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { makeCode, sanitizeText } from "@/lib/security";
import { PassportMilestone, SpeechDiagnostic } from "@/lib/types";

export async function GET() {
  const user = await getSessionUser();
  const db = readDb();
  const targetId = user?.id ?? "usr-student-1";
  return Response.json({
    diagnostics: db.diagnostics.filter((d) => d.userId === targetId),
  });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const topic = sanitizeText(body.topic, 180) || "Impromptu Leadership Prompt";
  const durationSec = Math.max(5, Math.min(180, Number(body.durationSec) || 30));
  const mode = body.mode === "microphone" ? "microphone" : "text-rehearsal";
  const wpm = Math.max(40, Math.min(240, Math.round(Number(body.wpm) || 125)));
  const fillerCount = Math.max(0, Math.min(40, Math.round(Number(body.fillerCount) || 1)));
  const clarityScore = Math.max(30, Math.min(99, Math.round(Number(body.clarityScore) || 80)));
  const pacingScore = Math.max(30, Math.min(99, Math.round(Number(body.pacingScore) || 82)));
  const confidenceScore = Math.max(
    30,
    Math.min(99, Math.round(Number(body.confidenceScore) || 79))
  );
  const structureScore = Math.max(
    30,
    Math.min(99, Math.round(Number(body.structureScore) || 81))
  );
  const overallReadiness = Math.round(
    (clarityScore + pacingScore + confidenceScore + structureScore) / 4
  );
  const transcriptPreview =
    sanitizeText(body.transcriptPreview, 260) ||
    "Completed 30-second Stage Readiness Studio diagnostic session.";
  const feedback = Array.isArray(body.feedback)
    ? body.feedback.map((x) => sanitizeText(x, 160)).filter(Boolean).slice(0, 4)
    : ["Session recorded cleanly."];

  const diagnostic: SpeechDiagnostic = {
    id: `diag-${Date.now().toString(36)}`,
    userId: user?.id ?? "guest",
    topic,
    durationSec,
    mode,
    wpm,
    fillerCount,
    clarityScore,
    pacingScore,
    confidenceScore,
    structureScore,
    overallReadiness,
    transcriptPreview,
    feedback,
    createdAt: new Date().toISOString(),
  };

  let awardedMilestone: PassportMilestone | null = null;

  if (user) {
    await updateDb((db) => {
      db.diagnostics.unshift(diagnostic);
      if (overallReadiness >= 60) {
        awardedMilestone = {
          id: `ms-stage-${Date.now().toString(36)}`,
          userId: user.id,
          title: `Stage Readiness Studio Snapshot (${overallReadiness}/100 Readiness)`,
          category: "Speaking",
          verificationStatus: "verified",
          credentialCode: makeCode("IUP-STG"),
          issuer: "InteractUp Stage Readiness Studio (Acoustic & Structure Telemetry)",
          dateISO: new Date().toISOString().slice(0, 10),
          points: 80,
          notes: `Prompt: "${topic.slice(0, 90)}" | ${wpm} WPM | ${mode}`,
        };
        db.milestones.unshift(awardedMilestone);
      }
    });
  }

  return Response.json(
    {
      diagnostic,
      awardedMilestone,
      savedToAccount: Boolean(user),
    },
    { status: 201 }
  );
}

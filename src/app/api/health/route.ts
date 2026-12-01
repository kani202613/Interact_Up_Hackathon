import { readDb } from "@/lib/db";

export async function GET() {
  const db = readDb();
  return Response.json({
    ok: true,
    service: "interactup-nexus",
    timestamp: new Date().toISOString(),
    aiMode: process.env.GEMINI_API_KEY ? "gemini" : "grounded-fallback",
    counts: {
      opportunities: db.opportunities.length,
      events: db.events.length,
      programs: db.programs.length,
      committee: db.committee.length,
      consentingPeers: db.users.filter((u) => u.publicProfileConsent).length,
    },
  });
}

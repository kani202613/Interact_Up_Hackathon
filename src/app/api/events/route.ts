import { getSessionUser, requireRole } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { sanitizeText } from "@/lib/security";
import { EventItem } from "@/lib/types";

export async function GET() {
  const db = readDb();
  const user = await getSessionUser();
  const userRegs = user
    ? db.registrations.filter((r) => r.userId === user.id && r.status === "confirmed")
    : [];

  return Response.json({
    events: db.events,
    registeredEventIds: userRegs.map((r) => r.eventId),
    registrations: userRegs,
  });
}

export async function POST(req: Request) {
  const auth = await requireRole(["admin"]);
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = sanitizeText(body.title, 120);
  const summary = sanitizeText(body.summary, 400);
  if (title.length < 4 || summary.length < 10) {
    return Response.json({ error: "Title and summary are required." }, { status: 400 });
  }

  const event: EventItem = {
    id: `evt-${Date.now().toString(36)}`,
    title,
    dateISO: sanitizeText(body.dateISO, 40) || "2026-12-29T18:00:00+05:30",
    endISO: sanitizeText(body.endISO, 40) || "2026-12-29T20:00:00+05:30",
    displayDate: sanitizeText(body.displayDate, 40) || "29 Dec 2026",
    timeWindow: sanitizeText(body.timeWindow, 60) || "06:00 PM – 08:00 PM IST",
    location: sanitizeText(body.location, 100) || "InteractUp Live Arena",
    mode: (sanitizeText(body.mode, 20) as EventItem["mode"]) || "Online",
    category: sanitizeText(body.category, 40) || "Workshop",
    summary,
    capacity: Number(body.capacity) || 100,
    registeredCount: 0,
    sourceType: body.sourceType === "verified" ? "verified" : "demo",
    highlights: ["Added via InteractUp Admin Dashboard"],
    host: sanitizeText(body.host, 80) || "InteractUp Core Committee",
  };

  await updateDb((db) => {
    db.events.unshift(event);
  });

  return Response.json({ event }, { status: 201 });
}

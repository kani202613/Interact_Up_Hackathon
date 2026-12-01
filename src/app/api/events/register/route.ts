import { getSessionUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { checkRateLimit, isValidEmail, makeCode, sanitizeEmail, sanitizeText } from "@/lib/security";
import { EventRegistration } from "@/lib/types";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`evt-reg:${ip}`, 25, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  const user = await getSessionUser();
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const eventId = sanitizeText(body.eventId, 60);
  const action = body.action === "cancel" ? "cancel" : "register";
  const attendeeName = sanitizeText(body.attendeeName || user?.name, 80);
  const attendeeEmail = sanitizeEmail(body.attendeeEmail || user?.email);
  const city = sanitizeText(body.city || user?.city, 60) || "India";

  if (!eventId) {
    return Response.json({ error: "Event ID is required." }, { status: 400 });
  }

  const db = readDb();
  const evt = db.events.find((e) => e.id === eventId);
  if (!evt) {
    return Response.json({ error: "Event not found." }, { status: 404 });
  }

  if (action === "cancel") {
    if (!user) {
      return Response.json({ error: "Sign in to cancel registration." }, { status: 401 });
    }
    await updateDb((state) => {
      const reg = state.registrations.find(
        (r) => r.eventId === eventId && r.userId === user.id && r.status === "confirmed"
      );
      if (reg) {
        reg.status = "cancelled";
        const target = state.events.find((e) => e.id === eventId);
        if (target && target.registeredCount > 0) target.registeredCount -= 1;
      }
    });
    return Response.json({ ok: true, status: "cancelled" });
  }

  if (attendeeName.length < 2 || !isValidEmail(attendeeEmail)) {
    return Response.json(
      { error: "Attendee name and valid email are required." },
      { status: 400 }
    );
  }

  const registration: EventRegistration = {
    id: `reg-${Date.now().toString(36)}`,
    userId: user?.id ?? "guest",
    eventId: evt.id,
    eventTitle: evt.title,
    attendeeName,
    attendeeEmail,
    city,
    status: "confirmed",
    ticketCode: makeCode("IUP-EVT"),
    createdAt: new Date().toISOString(),
  };

  await updateDb((state) => {
    state.registrations.unshift(registration);
    const target = state.events.find((e) => e.id === evt.id);
    if (target) target.registeredCount += 1;
  });

  return Response.json({ registration }, { status: 201 });
}

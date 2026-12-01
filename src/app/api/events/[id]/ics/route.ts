import { readDb } from "@/lib/db";

function toIcsUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return "20261212T120000Z";
  }
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = readDb();
  const evt = db.events.find((e) => e.id === id);
  if (!evt) {
    return new Response("Event not found", { status: 404 });
  }

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//InteractUp Nexus//Smart Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${evt.id}@interactup.in`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${toIcsUtc(evt.dateISO)}`,
    `DTEND:${toIcsUtc(evt.endISO)}`,
    `SUMMARY:${escapeIcs(evt.title)}`,
    `LOCATION:${escapeIcs(evt.location)}`,
    `DESCRIPTION:${escapeIcs(`${evt.summary} | Host: ${evt.host}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${evt.id}.ics"`,
    },
  });
}

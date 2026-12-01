import { updateDb } from "@/lib/db";
import {
  checkRateLimit,
  isValidEmail,
  sanitizeEmail,
  sanitizeText,
} from "@/lib/security";
import { ContactMessage } from "@/lib/types";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`contact:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = sanitizeText(body.name, 80);
  const email = sanitizeEmail(body.email);
  const topic = sanitizeText(body.topic, 80) || "General Inquiry";
  const message = sanitizeText(body.message, 800);

  if (name.length < 2 || !isValidEmail(email) || message.length < 10) {
    return Response.json(
      { error: "Name, valid email, and message (min 10 chars) are required." },
      { status: 400 }
    );
  }

  const record: ContactMessage = {
    id: `cnt-${Date.now().toString(36)}`,
    name,
    email,
    topic,
    message,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  await updateDb((db) => {
    db.contacts.unshift(record);
  });

  return Response.json({ contact: record }, { status: 201 });
}

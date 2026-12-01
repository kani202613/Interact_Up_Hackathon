import { getSessionUser } from "@/lib/auth";
import { generateGroundedAssistantReply } from "@/lib/knowledge";
import { checkRateLimit, sanitizeText } from "@/lib/security";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`assistant:${ip}`, 25, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many AI assistant requests. Please wait a moment." },
      { status: 429 }
    );
  }

  let body: { message?: unknown };
  try {
    body = (await req.json()) as { message?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const message = sanitizeText(body.message, 500);
  if (message.length < 2) {
    return Response.json(
      { error: "Please enter a question for InteractUp AI." },
      { status: 400 }
    );
  }

  const user = await getSessionUser();
  const reply = await generateGroundedAssistantReply(
    message,
    user
      ? {
          interests: user.interests,
          educationStage: user.educationStage,
          city: user.city,
        }
      : undefined
  );

  return Response.json(reply);
}

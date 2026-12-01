import { getSessionUser, requireUser } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { checkRateLimit, isValidEmail, sanitizeEmail, sanitizeText } from "@/lib/security";
import { ApplicationRecord } from "@/lib/types";

export async function GET() {
  const auth = await requireUser();
  if (auth.error) return auth.error;

  const db = readDb();
  const list =
    auth.user.role === "admin"
      ? db.applications
      : db.applications.filter((a) => a.userId === auth.user.id);

  return Response.json({ applications: list });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const rl = checkRateLimit(`apply:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Too many submissions." }, { status: 429 });
  }

  const sessionUser = await getSessionUser();
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const opportunityId = sanitizeText(body.opportunityId, 60);
  const userName = sanitizeText(body.userName || sessionUser?.name, 80);
  const userEmail = sanitizeEmail(body.userEmail || sessionUser?.email);
  const track = sanitizeText(body.track, 60) || "General Track";
  const motivation = sanitizeText(body.motivation, 600);
  const portfolioUrl = sanitizeText(body.portfolioUrl, 200);
  const availability = sanitizeText(body.availability, 80) || "Flexible";

  if (!opportunityId || userName.length < 2 || !isValidEmail(userEmail) || motivation.length < 15) {
    return Response.json(
      {
        error:
          "Opportunity ID, name, valid email, and motivation (min 15 chars) are required.",
      },
      { status: 400 }
    );
  }

  const db = readDb();
  const opp = db.opportunities.find((o) => o.id === opportunityId);
  if (!opp) {
    return Response.json({ error: "Opportunity not found." }, { status: 404 });
  }

  const record: ApplicationRecord = {
    id: `app-${Date.now().toString(36)}`,
    userId: sessionUser?.id ?? "guest",
    userName,
    userEmail,
    opportunityId: opp.id,
    opportunityTitle: opp.title,
    track,
    motivation,
    portfolioUrl,
    availability,
    status: "submitted",
    createdAt: new Date().toISOString(),
  };

  await updateDb((state) => {
    state.applications.unshift(record);
    const target = state.opportunities.find((o) => o.id === opp.id);
    if (target) target.applicantsCount += 1;
  });

  return Response.json({ application: record }, { status: 201 });
}

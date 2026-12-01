import { getSessionUser, requireUser } from "@/lib/auth";
import { readDb, toPublicUser, updateDb } from "@/lib/db";
import { sanitizeText } from "@/lib/security";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return Response.json({ user: null });
  }
  const db = readDb();
  return Response.json({
    user,
    applications: db.applications.filter((a) => a.userId === user.id),
    registrations: db.registrations.filter((r) => r.userId === user.id),
    milestones: db.milestones.filter((m) => m.userId === user.id),
    diagnostics: db.diagnostics.filter((d) => d.userId === user.id),
  });
}

export async function PATCH(req: Request) {
  const auth = await requireUser();
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const updated = await updateDb((db) => {
    const idx = db.users.findIndex((u) => u.id === auth.user.id);
    if (idx === -1) return null;
    const u = db.users[idx];

    if (typeof body.name === "string" && body.name.trim().length >= 2) {
      u.name = sanitizeText(body.name, 80);
    }
    if (typeof body.collegeOrOrg === "string") {
      u.collegeOrOrg = sanitizeText(body.collegeOrOrg, 120);
    }
    if (typeof body.city === "string") {
      u.city = sanitizeText(body.city, 60);
    }
    if (typeof body.educationStage === "string") {
      u.educationStage = sanitizeText(body.educationStage, 60);
    }
    if (typeof body.careerGoals === "string") {
      u.careerGoals = sanitizeText(body.careerGoals, 260);
    }
    if (typeof body.bio === "string") {
      u.bio = sanitizeText(body.bio, 260);
    }
    if (typeof body.seeking === "string") {
      u.seeking = sanitizeText(body.seeking, 140);
    }
    if (typeof body.publicProfileConsent === "boolean") {
      u.publicProfileConsent = body.publicProfileConsent;
    }
    if (Array.isArray(body.interests)) {
      u.interests = body.interests
        .map((x) => sanitizeText(x, 40))
        .filter(Boolean)
        .slice(0, 10);
    }
    if (Array.isArray(body.skills)) {
      u.skills = body.skills
        .map((x) => sanitizeText(x, 40))
        .filter(Boolean)
        .slice(0, 10);
    }
    if (Array.isArray(body.preferredOpportunities)) {
      u.preferredOpportunities = body.preferredOpportunities
        .map((x) => sanitizeText(x, 40))
        .filter(Boolean)
        .slice(0, 8);
    }
    if (typeof body.toggleBookmark === "string") {
      const id = sanitizeText(body.toggleBookmark, 60);
      if (u.bookmarks.includes(id)) {
        u.bookmarks = u.bookmarks.filter((b) => b !== id);
      } else {
        u.bookmarks.push(id);
      }
    }
    if (typeof body.toggleSavedEvent === "string") {
      const id = sanitizeText(body.toggleSavedEvent, 60);
      if (u.savedEvents.includes(id)) {
        u.savedEvents = u.savedEvents.filter((e) => e !== id);
      } else {
        u.savedEvents.push(id);
      }
    }
    return toPublicUser(u);
  });

  if (!updated) {
    return Response.json({ error: "User not found." }, { status: 404 });
  }
  return Response.json({ user: updated });
}

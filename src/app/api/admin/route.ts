import { requireRole } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { makeCode, sanitizeText } from "@/lib/security";
import { AnnouncementItem } from "@/lib/types";

export async function GET() {
  const auth = await requireRole(["admin"]);
  if (auth.error) return auth.error;

  const db = readDb();
  return Response.json({
    stats: {
      users: db.users.length,
      opportunities: db.opportunities.length,
      events: db.events.length,
      applications: db.applications.length,
      registrations: db.registrations.length,
      partnerships: db.partnerships.length,
      openReports: db.reports.filter((r) => r.status === "open").length,
      unverifiedMilestones: db.milestones.filter(
        (m) => m.verificationStatus === "self-reported"
      ).length,
    },
    applications: db.applications,
    partnerships: db.partnerships,
    announcements: db.announcements,
    milestones: db.milestones,
    reports: db.reports,
    contacts: db.contacts,
    users: db.users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      city: u.city,
      streakRank: u.streakRank,
    })),
  });
}

export async function PATCH(req: Request) {
  const auth = await requireRole(["admin"]);
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const action = sanitizeText(body.action, 40);

  if (action === "update_application") {
    const id = sanitizeText(body.id, 60);
    const status = sanitizeText(body.status, 30) as
      | "submitted"
      | "under-review"
      | "accepted"
      | "waitlisted";
    const ok = await updateDb((db) => {
      const app = db.applications.find((a) => a.id === id);
      if (!app) return false;
      app.status = status;
      return true;
    });
    if (!ok) return Response.json({ error: "Application not found." }, { status: 404 });
    return Response.json({ ok: true });
  }

  if (action === "update_partnership") {
    const id = sanitizeText(body.id, 60);
    const status = sanitizeText(body.status, 30) as
      | "received"
      | "reviewing"
      | "proposal-sent"
      | "approved";
    const ok = await updateDb((db) => {
      const prt = db.partnerships.find((p) => p.id === id);
      if (!prt) return false;
      prt.status = status;
      return true;
    });
    if (!ok) return Response.json({ error: "Inquiry not found." }, { status: 404 });
    return Response.json({ ok: true });
  }

  if (action === "verify_milestone") {
    const id = sanitizeText(body.id, 60);
    const ok = await updateDb((db) => {
      const ms = db.milestones.find((m) => m.id === id);
      if (!ms) return false;
      ms.verificationStatus = "verified";
      ms.credentialCode = makeCode("IUP-VER");
      ms.issuer = `Verified by ${auth.user.name} (InteractUp Core)`;
      ms.points = Math.max(ms.points, 120);
      return true;
    });
    if (!ok) return Response.json({ error: "Milestone not found." }, { status: 404 });
    return Response.json({ ok: true });
  }

  if (action === "resolve_report") {
    const id = sanitizeText(body.id, 60);
    const ok = await updateDb((db) => {
      const rep = db.reports.find((r) => r.id === id);
      if (!rep) return false;
      rep.status = "resolved";
      return true;
    });
    if (!ok) return Response.json({ error: "Report not found." }, { status: 404 });
    return Response.json({ ok: true });
  }

  if (action === "add_announcement") {
    const title = sanitizeText(body.title, 120);
    const summary = sanitizeText(body.summary, 320);
    const tag = sanitizeText(body.tag, 40) || "Update";
    if (title.length < 4 || summary.length < 10) {
      return Response.json({ error: "Title and summary required." }, { status: 400 });
    }
    const ann: AnnouncementItem = {
      id: `ann-${Date.now().toString(36)}`,
      title,
      dateLabel: "Nov 2026 (Admin Broadcast)",
      tag,
      summary,
      ctaLabel: "Explore Opportunities",
      ctaHref: "/opportunities",
      sourceType: "demo",
    };
    await updateDb((db) => {
      db.announcements.unshift(ann);
    });
    return Response.json({ announcement: ann }, { status: 201 });
  }

  return Response.json({ error: "Unknown admin action." }, { status: 400 });
}

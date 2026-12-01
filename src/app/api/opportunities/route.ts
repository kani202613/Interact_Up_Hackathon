import { NextRequest } from "next/server";
import { getSessionUser, requireRole } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import { rankOpportunitiesForProfile } from "@/lib/knowledge";
import { sanitizeText } from "@/lib/security";
import { Opportunity } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const params = req.nextUrl.searchParams;
  const q = (params.get("q") || "").trim().toLowerCase();
  const category = params.get("category") || "All";
  const eligibility = params.get("eligibility") || "All";
  const mode = params.get("mode") || "All";
  const location = (params.get("location") || "").trim().toLowerCase();

  const list = db.opportunities.filter((opp) => {
    if (category !== "All" && opp.category !== category) return false;
    if (eligibility !== "All" && opp.eligibility !== eligibility) return false;
    if (mode !== "All" && opp.mode !== mode) return false;
    if (location && !opp.location.toLowerCase().includes(location)) return false;
    if (q) {
      const hay = `${opp.title} ${opp.org} ${opp.summary} ${opp.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (params.get("match") === "1") {
    const user = await getSessionUser();
    const interestsParam = params.get("interests");
    const skillsParam = params.get("skills");
    const preferredParam = params.get("preferred");
    const goalsParam = params.get("goals") || user?.careerGoals || "";
    const educationParam = params.get("education") || user?.educationStage || "College Student";
    const locParam = params.get("userLocation") || user?.city || "India";

    const ranked = rankOpportunitiesForProfile(list, {
      interests: interestsParam
        ? interestsParam.split(",").map((s) => s.trim()).filter(Boolean)
        : user?.interests ?? ["Public Speaking", "Leadership"],
      skills: skillsParam
        ? skillsParam.split(",").map((s) => s.trim()).filter(Boolean)
        : user?.skills ?? ["Communication"],
      preferredCategories: preferredParam
        ? preferredParam.split(",").map((s) => s.trim()).filter(Boolean)
        : user?.preferredOpportunities ?? ["Competition", "Fluency"],
      goals: goalsParam,
      education: educationParam,
      location: locParam,
    });

    return Response.json({
      opportunities: ranked.map((r) => ({
        ...r.opportunity,
        matchScore: r.score,
        matchReasons: r.reasons,
      })),
    });
  }

  return Response.json({ opportunities: list });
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
    return Response.json(
      { error: "Title and summary are required." },
      { status: 400 }
    );
  }

  const opp: Opportunity = {
    id: `opp-${Date.now().toString(36)}`,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60),
    title,
    org: sanitizeText(body.org, 80) || "InteractUp Community",
    category: (sanitizeText(body.category, 30) as Opportunity["category"]) || "Leadership",
    eligibility:
      (sanitizeText(body.eligibility, 30) as Opportunity["eligibility"]) || "All Youth",
    location: sanitizeText(body.location, 80) || "Pan-India",
    mode: (sanitizeText(body.mode, 20) as Opportunity["mode"]) || "Online",
    deadline: sanitizeText(body.deadline, 20) || "2026-12-31",
    reward: sanitizeText(body.reward, 120) || "Verified Growth Passport Credential",
    summary,
    highlights: Array.isArray(body.highlights)
      ? body.highlights.map((x) => sanitizeText(x, 120)).filter(Boolean)
      : ["Published via InteractUp Admin CMS"],
    tags: Array.isArray(body.tags)
      ? body.tags.map((x) => sanitizeText(x, 40)).filter(Boolean)
      : ["Leadership"],
    requiredSkills: Array.isArray(body.requiredSkills)
      ? body.requiredSkills.map((x) => sanitizeText(x, 40)).filter(Boolean)
      : ["Communication"],
    sourceType: body.sourceType === "verified" ? "verified" : "demo",
    status: "open",
    applicantsCount: 0,
  };

  await updateDb((db) => {
    db.opportunities.unshift(opp);
  });

  return Response.json({ opportunity: opp }, { status: 201 });
}

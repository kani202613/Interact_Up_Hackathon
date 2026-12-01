import { readDb } from "./db";
import { Opportunity } from "./types";

export interface MatchProfileInput {
  interests: string[];
  education: string;
  skills: string[];
  goals: string;
  location: string;
  preferredCategories: string[];
}

export interface OpportunityMatchResult {
  opportunity: Opportunity;
  score: number; // 0..100
  reasons: string[];
}

/**
 * Explainable opportunity scoring engine combining interest overlap,
 * skill alignment, goal keyword affinity, location/mode fit, and track preference.
 */
export function rankOpportunitiesForProfile(
  opportunities: Opportunity[],
  profile: MatchProfileInput
): OpportunityMatchResult[] {
  const interestsLower = profile.interests.map((s) => s.toLowerCase());
  const skillsLower = profile.skills.map((s) => s.toLowerCase());
  const preferredLower = profile.preferredCategories.map((s) => s.toLowerCase());
  const goalTokens = profile.goals
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3);
  const locationLower = profile.location.toLowerCase().trim();
  const eduLower = profile.education.toLowerCase();

  return opportunities
    .map((opp) => {
      let score = 38; // Base relevance for active youth opportunities
      const reasons: string[] = [];

      // 1. Category preference
      if (preferredLower.includes(opp.category.toLowerCase())) {
        score += 22;
        reasons.push(`Matches your preferred track (${opp.category})`);
      }

      // 2. Interest overlap with tags & summary
      const matchedTags = opp.tags.filter((tag) =>
        interestsLower.some(
          (i) => tag.toLowerCase().includes(i) || i.includes(tag.toLowerCase())
        )
      );
      if (matchedTags.length > 0) {
        score += Math.min(20, matchedTags.length * 10);
        reasons.push(`Aligns with your interests: ${matchedTags.join(", ")}`);
      }

      // 3. Skill overlap
      const matchedSkills = opp.requiredSkills.filter((req) =>
        skillsLower.some(
          (sk) => req.toLowerCase().includes(sk) || sk.includes(req.toLowerCase())
        )
      );
      if (matchedSkills.length > 0) {
        score += Math.min(16, matchedSkills.length * 8);
        reasons.push(`Leverages your skills: ${matchedSkills.join(", ")}`);
      }

      // 4. Goal keyword alignment
      const oppText = `${opp.title} ${opp.summary} ${opp.highlights.join(" ")}`.toLowerCase();
      const goalHits = goalTokens.filter((tok) => oppText.includes(tok));
      if (goalHits.length > 0) {
        score += Math.min(12, goalHits.length * 4);
        reasons.push(
          `Supports your goal keywords (${goalHits.slice(0, 3).join(", ")})`
        );
      }

      // 5. Eligibility & Location fit
      if (
        opp.eligibility === "All Youth" ||
        (eduLower.includes("college") && opp.eligibility === "College Students") ||
        (eduLower.includes("b.tech") && opp.eligibility === "College Students") ||
        (eduLower.includes("mba") &&
          (opp.eligibility === "College Students" ||
            opp.eligibility === "Young Professionals")) ||
        (eduLower.includes("professional") &&
          opp.eligibility === "Young Professionals") ||
        (eduLower.includes("founder") && opp.eligibility === "Founders")
      ) {
        score += 6;
        reasons.push(`Eligible for your stage (${opp.eligibility})`);
      }

      if (
        opp.mode === "Online" ||
        (locationLower && opp.location.toLowerCase().includes(locationLower))
      ) {
        score += 4;
        reasons.push(
          opp.mode === "Online"
            ? "Accessible remotely via Online format"
            : `Accessible near ${profile.location}`
        );
      }

      const clamped = Math.max(42, Math.min(99, score));
      if (reasons.length === 0) {
        reasons.push("Open pan-India InteractUp opportunity with zero-cost barrier");
      }

      return {
        opportunity: opp,
        score: clamped,
        reasons: reasons.slice(0, 3),
      };
    })
    .sort((a, b) => b.score - a.score);
}

interface KnowledgeEntry {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
  links: { label: string; href: string }[];
}

const VERIFIED_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: "about",
    title: "About InteractUp",
    keywords: ["about", "ngo", "mission", "interactup", "what is", "stats", "numbers"],
    answer:
      "InteractUp is a registered national-level, student-first NGO empowering young people across 45+ campus chapters and 5,000+ active members. Its core mission is to eliminate stage anxiety, dismantle transactional networking, and connect students, young professionals, founders, and institutions through 14+ active initiatives, 120+ national showcases, and 15,000+ peer connections.",
    links: [
      { label: "About & Core Committee", href: "/about" },
      { label: "Impact & Presence Map", href: "/impact" },
    ],
  },
  {
    id: "fluency",
    title: "Mrs. Shweta Shukla's Fluency Chapters & Stage Fear",
    keywords: [
      "fluency",
      "shweta",
      "shukla",
      "stage fear",
      "speaking",
      "anxiety",
      "booth",
      "nervous",
      "public speaking",
    ],
    answer:
      "To conquer stage anxiety, InteractUp offers two verified paths: (1) Mrs. Shweta Shukla's Fluency Chapters — 100% free Mon/Wed live coaching strictly capped at 4 peers per batch; and (2) the 30-Second Stage Readiness Studio (/booth), where you can practice impromptu topics with live acoustic pacing & clarity feedback saved to your Growth Passport.",
    links: [
      { label: "Launch 30s Stage Studio", href: "/booth" },
      { label: "Apply for Fluency Batch", href: "/opportunities?category=Fluency" },
    ],
  },
  {
    id: "hackathon",
    title: "InteractUp Nexus National Hackathon (Unstop)",
    keywords: [
      "hackathon",
      "nexus",
      "unstop",
      "prize",
      "round 1",
      "rules",
      "submit",
      "team",
    ],
    answer:
      "The InteractUp Nexus National Hackathon is an online Web Development & UI/UX Design competition (teams of 1–3 members: college students, professionals, school students, or freshers). Round 1 runs 28 Nov – 12 Dec 2026. Rewards include a ₹50,000 Cash Prize Pool (₹10,000 each for Top 5 winners), Pre-Placement Interviews/Internships, and an additional ₹50,000 Exceptional Work Bonus for deployment-ready work.",
    links: [
      { label: "View Event & Calendar (.ics)", href: "/events" },
      { label: "Explore Hackathon Track", href: "/opportunities" },
    ],
  },
  {
    id: "streak",
    title: "Certificate Streak System & LinkedIn Builder",
    keywords: [
      "streak",
      "certificate",
      "bronze",
      "silver",
      "gold",
      "rank",
      "linkedin",
      "debates",
    ],
    answer:
      "InteractUp's Certificate Streak System progresses from Newcomer -> Bronze 2 -> Bronze 1 -> Silver 2 -> Silver 1 -> Gold 2 -> Gold 1 Max. Crucially, losing a match pauses your rank instead of resetting it — protecting learners from anxiety. You can test progression, verify credentials, and generate LinkedIn showcase posts in the Leadership & Streak Arena.",
    links: [
      { label: "Open Streak Arena", href: "/leadership" },
      { label: "View Growth Passport", href: "/passport" },
    ],
  },
  {
    id: "connect-circle",
    title: "Connect Circles & Community Collaboration",
    keywords: [
      "circle",
      "connect",
      "wellness",
      "friends",
      "lonely",
      "bangalore",
      "bengaluru",
      "mental",
      "community",
      "teammate",
      "mentor",
    ],
    answer:
      "Connect Circles place 10–12 curated peers into confidential, non-transactional wellness and mentorship circles (including verified city chapter meetups in Bengaluru and Delhi). In the Community Hub, you can also run the 3-question Circle Matchmaker or discover consenting mentors and hackathon teammates.",
    links: [
      { label: "Open Community & Matchmaker", href: "/community" },
      { label: "View Upcoming Mixers", href: "/events" },
    ],
  },
  {
    id: "startup",
    title: "Startup Launchpad, 50k Sprint & Mind Nutrients",
    keywords: [
      "startup",
      "founder",
      "cofounder",
      "co-founder",
      "entrepreneur",
      "pitch",
      "50k",
      "sprint",
      "shark tank",
      "blueprint",
      "nutrients",
      "mind",
    ],
    answer:
      "Aspiring founders can join Startup Launchpad & Blueprint Syndicate Partners for MVP testing, co-founder matchmaking, and pitching toward events like 'Your Idea. Our Capital: 50k Sprint (Season 2)' and 'Shark Tank: On-the-Spot Product Innovation Challenge'. For technical & hard-skill growth, Mind Nutrients runs weekly 6–7 builder rooms with 10-minute peer teaching.",
    links: [
      { label: "Startup Launchpad", href: "/entrepreneurship" },
      { label: "Programs Directory", href: "/programs" },
    ],
  },
  {
    id: "immersion",
    title: "University Immersion Program & Partnerships",
    keywords: [
      "immersion",
      "university",
      "college",
      "delhi",
      "campus",
      "partner",
      "corporate",
      "sponsor",
      "budget",
      "proposal",
      "3000",
    ],
    answer:
      "InteractUp's University Immersion Program (New Delhi Edition) hosts 2–7 day experiential cohorts for 20+ students starting from ₹3,000/student/day — featuring The Real Delhi Market Challenge, 4-stage pedagogical debriefs, 12 cultural landmarks, and pathways to the International Youth Summit (Dec Edition). Universities and corporate partners can calculate cohort budgets and submit tracked proposals directly.",
    links: [
      { label: "University Immersion Configurator", href: "/immersion" },
      { label: "Partner Portal & Tracking", href: "/partners" },
    ],
  },
  {
    id: "passport",
    title: "Youth Growth Passport & Verification",
    keywords: [
      "passport",
      "verify",
      "credential",
      "badge",
      "portfolio",
      "volunteer",
      "profile",
      "dashboard",
    ],
    answer:
      "Your Youth Growth Passport separates Verified Credentials (issued with unique codes like IUP-VER-2026-... from Fluency Chapters, Streak Adjudication, or Stage Readiness Diagnostics) from Self-Reported Goals and Volunteer Logs. Anyone or any recruiter can verify a credential code directly inside the Passport verifier.",
    links: [
      { label: "Open Growth Passport", href: "/passport" },
      { label: "Member Dashboard", href: "/dashboard" },
    ],
  },
  {
    id: "contact",
    title: "Contact, WhatsApp & Governance",
    keywords: [
      "contact",
      "whatsapp",
      "phone",
      "email",
      "committee",
      "megha",
      "nayna",
      "privacy",
      "help",
    ],
    answer:
      "InteractUp's Tenure 2026–2027 National Core Committee is led by President Megha and General Secretary Nayna alongside 12 Core Members. Official WhatsApp support is available at +91 8383848516, and you can submit tracked messages via the native Contact page.",
    links: [
      { label: "Contact InteractUp", href: "/contact" },
      { label: "Core Committee & About", href: "/about" },
    ],
  },
];

export interface AssistantReply {
  answer: string;
  mode: "gemini" | "grounded-fallback";
  citations: { label: string; href: string }[];
  matchedOpportunities: { id: string; title: string; category: string }[];
}

export async function generateGroundedAssistantReply(
  question: string,
  userProfile?: {
    interests?: string[];
    educationStage?: string;
    city?: string;
  }
): Promise<AssistantReply> {
  const db = readDb();
  const qLower = question.toLowerCase();

  // Find relevant knowledge entries
  const scoredKnowledge = VERIFIED_KNOWLEDGE.map((entry) => {
    const hits = entry.keywords.filter((kw) => qLower.includes(kw)).length;
    return { entry, hits };
  })
    .filter((item) => item.hits > 0)
    .sort((a, b) => b.hits - a.hits);

  // Find relevant live opportunities from DB
  const matchedOpps = db.opportunities
    .filter((opp) => {
      const text = `${opp.title} ${opp.category} ${opp.tags.join(" ")} ${opp.summary}`.toLowerCase();
      return qLower
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 3)
        .some((tok) => text.includes(tok));
    })
    .slice(0, 3)
    .map((o) => ({ id: o.id, title: o.title, category: o.category }));

  const fallbackEntries =
    scoredKnowledge.length > 0
      ? scoredKnowledge.slice(0, 2).map((s) => s.entry)
      : [VERIFIED_KNOWLEDGE[0], VERIFIED_KNOWLEDGE[1]];

  const citations = Array.from(
    new Map(
      fallbackEntries
        .flatMap((e) => e.links)
        .map((link) => [link.href, link])
    ).values()
  ).slice(0, 4);

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (apiKey) {
    try {
      const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
      const contextBlock = [
        "VERIFIED INTERACTUP KNOWLEDGE:",
        ...VERIFIED_KNOWLEDGE.map((k) => `- ${k.title}: ${k.answer}`),
        "CURRENT PLATFORM OPPORTUNITIES:",
        ...db.opportunities.map(
          (o) =>
            `- [${o.sourceType.toUpperCase()}] ${o.title} (${o.category}, ${o.mode}, Eligibility: ${o.eligibility}, Deadline: ${o.deadline}, Reward: ${o.reward})`
        ),
        "CURRENT EVENTS:",
        ...db.events.map(
          (e) =>
            `- ${e.title} on ${e.displayDate} (${e.mode}, ${e.location})`
        ),
      ].join("\n");

      const systemInstruction = `You are InteractUp AI — the Personal Youth Growth Assistant for InteractUp, a national-level youth empowerment NGO in India.
STRICT GROUNDING RULES:
1. Only cite facts, programs, events, statistics, and opportunities present in the context below.
2. NEVER invent fake events, fake chapter cities, fake prize amounts, or fake organizational claims.
3. If an opportunity is marked [DEMO], explicitly note it is a platform demonstration pilot.
4. Keep answers actionable, encouraging, structured in 2–4 concise paragraphs/bullets, and end with concrete next steps on the platform.
User profile context: ${JSON.stringify(userProfile ?? {})}

${contextBlock}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: "user", parts: [{ text: question }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 450,
            },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            answer: text,
            mode: "gemini",
            citations,
            matchedOpportunities: matchedOpps,
          };
        }
      }
    } catch {
      // Fall through cleanly to grounded deterministic engine
    }
  }

  // Grounded deterministic rule-based response
  const parts: string[] = [];
  if (scoredKnowledge.length > 0) {
    parts.push(scoredKnowledge[0].entry.answer);
    if (scoredKnowledge[1]) {
      parts.push(scoredKnowledge[1].entry.answer);
    }
  } else {
    parts.push(
      "Here is how InteractUp can help you grow right now: whether you want to conquer stage anxiety in Mrs. Shweta Shukla's 4-peer Fluency Chapters, build authentic bonds in Connect Circles, compete in national showcases toward a Gold Streak, or pitch in Startup Launchpad, every core youth track is 100% free."
    );
  }

  if (matchedOpps.length > 0) {
    parts.push(
      `Matching live opportunities on the platform right now: ${matchedOpps
        .map((m) => `${m.title} (${m.category})`)
        .join("; ")}.`
    );
  }

  if (userProfile?.interests && userProfile.interests.length > 0) {
    parts.push(
      `Based on your profile interests (${userProfile.interests
        .slice(0, 3)
        .join(", ")}), try visiting the Opportunity Explorer for an explainable match score or run a 30-second diagnostic in the Stage Readiness Studio.`
    );
  }

  return {
    answer: parts.join("\n\n"),
    mode: "grounded-fallback",
    citations,
    matchedOpportunities: matchedOpps,
  };
}

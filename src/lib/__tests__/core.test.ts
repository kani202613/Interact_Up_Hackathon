import { describe, expect, it } from "vitest";
import { createInitialSeed } from "@/lib/seed";
import {
  generateGroundedAssistantReply,
  rankOpportunitiesForProfile,
} from "@/lib/knowledge";
import {
  hashPassword,
  sanitizeText,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from "@/lib/security";

describe("InteractUp Nexus Core Security, AI & Matching", () => {
  it("hashes and verifies passwords safely with random salts", () => {
    const h1 = hashPassword("InteractUp2026!");
    const h2 = hashPassword("InteractUp2026!");
    expect(h1).not.toEqual(h2);
    expect(verifyPassword("InteractUp2026!", h1)).toBe(true);
    expect(verifyPassword("WrongPass!", h1)).toBe(false);
  });

  it("signs and verifies HMAC session tokens and rejects tampering", () => {
    const token = signSessionToken({
      sub: "usr-student-1",
      email: "aarav.demo@interactup.local",
      role: "member",
    });
    const parsed = verifySessionToken(token);
    expect(parsed?.sub).toBe("usr-student-1");
    expect(verifySessionToken(`${token}tamper`)).toBeNull();
  });

  it("sanitizes angle brackets and excessive whitespace", () => {
    expect(sanitizeText("  <script>Hello   World</script>  ")).toBe(
      "scriptHello World/script"
    );
  });

  it("ranks opportunities with explainable reasons based on user profile", () => {
    const seed = createInitialSeed();
    const ranked = rankOpportunitiesForProfile(seed.opportunities, {
      interests: ["Public Speaking", "Fluency"],
      skills: ["Stage Speaking", "Communication"],
      preferredCategories: ["Fluency"],
      goals: "Overcome stage anxiety in small batches",
      education: "College Student",
      location: "New Delhi",
    });

    expect(ranked[0].opportunity.category).toBe("Fluency");
    expect(ranked[0].score).toBeGreaterThan(75);
    expect(ranked[0].reasons.length).toBeGreaterThan(0);
  });

  it("provides strictly grounded AI assistant responses without API key", async () => {
    const reply = await generateGroundedAssistantReply(
      "How does the Certificate Streak rank work if I lose?",
      { interests: ["Public Speaking"], city: "New Delhi" }
    );
    expect(reply.mode).toBe("grounded-fallback");
    expect(reply.answer.toLowerCase()).toContain("pause");
    expect(reply.citations.length).toBeGreaterThan(0);
  });

  it("ensures seed data never exposes private disciplinary keys on committee members", () => {
    const seed = createInitialSeed();
    expect(seed.committee.length).toBe(14);
    for (const member of seed.committee) {
      expect("demerits" in member).toBe(false);
      expect("warnings" in member).toBe(false);
    }
  });
});

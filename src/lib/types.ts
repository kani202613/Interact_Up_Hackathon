export type UserRole = "member" | "mentor" | "partner" | "admin";

export type SourceLabel = "verified" | "demo";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  collegeOrOrg: string;
  city: string;
  educationStage: string;
  interests: string[];
  skills: string[];
  careerGoals: string;
  preferredOpportunities: string[];
  streakRank: string;
  streakWins: number;
  passportCode: string;
  publicProfileConsent: boolean;
  bio: string;
  seeking: string;
  bookmarks: string[];
  savedEvents: string[];
  createdAt: string;
}

export type PublicUser = Omit<UserRecord, "passwordHash">;

export type OpportunityCategory =
  | "Competition"
  | "Leadership"
  | "Entrepreneurship"
  | "Internship"
  | "Volunteer"
  | "Summit"
  | "Fluency"
  | "Networking";

export interface Opportunity {
  id: string;
  slug: string;
  title: string;
  org: string;
  category: OpportunityCategory;
  eligibility:
    | "All Youth"
    | "College Students"
    | "Young Professionals"
    | "Founders"
    | "Institutions";
  location: string;
  mode: "Online" | "Offline" | "Hybrid";
  deadline: string;
  reward: string;
  summary: string;
  highlights: string[];
  tags: string[];
  requiredSkills: string[];
  sourceType: SourceLabel;
  status: "open" | "closing-soon" | "closed";
  applicantsCount: number;
}

export interface EventItem {
  id: string;
  title: string;
  dateISO: string;
  endISO: string;
  displayDate: string;
  timeWindow: string;
  location: string;
  mode: "Online" | "Offline" | "Hybrid";
  category: string;
  summary: string;
  capacity: number;
  registeredCount: number;
  sourceType: SourceLabel;
  highlights: string[];
  host: string;
  pastHighlights?: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  pillar:
    | "Speaking & Fluency"
    | "Wellness & Circles"
    | "Entrepreneurship"
    | "Leadership & Global"
    | "Career & Skills";
  cadence: string;
  groupSize: string;
  cost: string;
  summary: string;
  outcomes: string[];
  eligibility: string;
  ctaLabel: string;
  ctaHref: string;
  sourceType: SourceLabel;
}

export interface ApplicationRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  opportunityId: string;
  opportunityTitle: string;
  track: string;
  motivation: string;
  portfolioUrl: string;
  availability: string;
  status: "submitted" | "under-review" | "accepted" | "waitlisted";
  createdAt: string;
}

export interface EventRegistration {
  id: string;
  userId: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  city: string;
  status: "confirmed" | "cancelled";
  ticketCode: string;
  createdAt: string;
}

export interface PassportMilestone {
  id: string;
  userId: string;
  title: string;
  category:
    | "Speaking"
    | "Leadership"
    | "Entrepreneurship"
    | "Volunteer"
    | "Competition"
    | "Fluency";
  verificationStatus: "verified" | "self-reported";
  credentialCode: string;
  issuer: string;
  dateISO: string;
  points: number;
  notes: string;
}

export interface SpeechDiagnostic {
  id: string;
  userId: string;
  topic: string;
  durationSec: number;
  mode: "microphone" | "text-rehearsal";
  wpm: number;
  fillerCount: number;
  clarityScore: number;
  pacingScore: number;
  confidenceScore: number;
  structureScore: number;
  overallReadiness: number;
  transcriptPreview: string;
  feedback: string[];
  createdAt: string;
}

export interface PartnershipInquiry {
  id: string;
  referenceId: string;
  orgName: string;
  orgType:
    | "College / University"
    | "Corporate / Brand"
    | "NGO / Community"
    | "Sponsor";
  contactName: string;
  contactEmail: string;
  phone: string;
  city: string;
  interestArea: string;
  cohortSize?: number;
  durationDays?: number;
  estimatedBudgetInr?: number;
  message: string;
  status: "received" | "reviewing" | "proposal-sent" | "approved";
  createdAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  dateLabel: string;
  tag: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  sourceType: SourceLabel;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  bio: string;
  focusArea: string;
  initials: string;
  accent: string;
}

export interface CommunityReport {
  id: string;
  reporterId: string;
  reporterName: string;
  targetUserId: string;
  targetName: string;
  reason: string;
  details: string;
  status: "open" | "reviewed" | "resolved";
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: "new" | "responded";
  createdAt: string;
}

export interface ImpactNode {
  id: string;
  region: "North India" | "South India" | "West India" | "East India" | "International";
  city: string;
  country: string;
  title: string;
  status: "Verified Active Host" | "Verified Campus Network" | "Demo Pilot Hub";
  initiatives: string[];
  description: string;
  x: number; // SVG percentage 0-100
  y: number; // SVG percentage 0-100
  sourceType: SourceLabel;
}

export interface DatabaseState {
  users: UserRecord[];
  opportunities: Opportunity[];
  events: EventItem[];
  programs: ProgramItem[];
  applications: ApplicationRecord[];
  registrations: EventRegistration[];
  milestones: PassportMilestone[];
  diagnostics: SpeechDiagnostic[];
  partnerships: PartnershipInquiry[];
  announcements: AnnouncementItem[];
  committee: CommitteeMember[];
  reports: CommunityReport[];
  contacts: ContactMessage[];
  impactNodes: ImpactNode[];
}

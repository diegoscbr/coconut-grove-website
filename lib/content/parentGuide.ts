// Parent guide — punch list P1 (safety and instruction) and P2 (one table
// comparing every youth program by age, days and fee).
//
// SCOPE RULE, set by Diego 2026-10-09: no "TBD" copy anywhere. If a fact is not
// settled, the section does not exist. That is why this page has no weather
// cancellation section, no refund section, and no day-one packing list: P3 and
// P4 are still unanswered by Maru and Rosa. Add the section when the fact
// arrives, not a placeholder now.
//
// Settled and therefore included:
//   - US Sailing Accredited School + certified instructors. Not new copy; this
//     is already live and client-approved at lib/content/adultProgram.ts:46.
//   - USCG-approved life jackets. Confirmed by Diego as the whole life jacket
//     policy and cleared for copy.
// Explicitly dropped by Diego, do not add back without asking:
//   - coach-to-sailor ratios (not needed)
//   - safety boat counts (not needed)
//   - swim test language (none for now)
import { YOUTH_PROGRAMS } from "@/lib/youthPrograms";

export const PARENT_GUIDE_CONTENT = {
  seo: {
    title: "A Parent's Guide to Youth Sailing | Coconut Grove Sailing Club",
    description:
      "Safety, instruction and a side-by-side comparison of every youth sailing program at the Coconut Grove Sailing Club Instructional Center: ages, days per week and fees in one table.",
  },
  hero: {
    breadcrumbCurrent: "Parent Guide",
    headline: "A Parent's Guide",
    subhead:
      "Answers to the questions parents ask us first, and one table that compares every program.",
    locationChip: "Biscayne Bay · Coconut Grove",
  },
  intro: {
    eyebrow: "Before the first day",
    headline: "Who is teaching, and how we keep it safe.",
    prose: [
      "Most families ask two things first: who does the teaching, and what happens on the water.",
      "The CGSC Instructional Center is a **US Sailing Accredited School**. We hold every course to the highest national standards for safety, instruction and seamanship. Our instructors are **US Sailing certified**.",
      "**Every sailor wears a US Coast Guard approved life jacket whenever they are on the water.** That applies to every session of every program on this page.",
      "Sending a child to camp? The [camp policies](/camp-policies) cover a typical day, what to pack, drop-off and pickup, weather and refunds.",
    ],
  },
  comparison: {
    eyebrow: "Every program, side by side",
    headline: "Ages, days and fees.",
    lead: "These are the fall 2026 programs and prices. Programs with more than one schedule show a fee range. The youth sailing page lists the exact options.",
    columns: ["Program", "Ages", "Days / week", "Member", "Non-Member"],
    rows: YOUTH_PROGRAMS,
    footnotes: [
      "Home School Sailing is a single price for members and non-members.",
      "Fees are per season. The registration page is authoritative if anything here disagrees with it.",
    ],
    ctaLabel: "See full schedules →",
    ctaHref: "/programs/camps-coaching",
  },
  next: {
    eyebrow: "Ready when you are",
    headline: "Register, or just ask.",
    prose:
      "If you're not sure which program fits, tell us your sailor's age and interests and we'll suggest one.",
    registerLabel: "Register for fall youth sailing →",
    contactName: "Rosa Lamela",
    contactRole: "Director of Programs & Development",
    contactEmail: "manager@cgscic.org",
  },
};

export type ParentGuideContent = typeof PARENT_GUIDE_CONTENT;

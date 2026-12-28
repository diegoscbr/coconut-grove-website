// Registration landing page — punch list S1.
//
// Peter's 9 October revision chose this over a direct Clubspot link on the
// homepage: "build a /register landing page routing to youth, adult, and
// racing registration with season dates, not just a direct link to the current
// Fall registration, more durable across seasons."
//
// THREE ROUTES, NOT THREE CLUBSPOT LINKS. Only two Clubspot registrations
// exist (youth fa7vTl77ap, adult zzXFEJa92k). Racing has never had one: the
// Race Team page's own call to action is "Contact us to get started", because
// placing a sailor on a racing team is a conversation about level, not a
// checkout. This page says that plainly rather than inventing a third link or
// leaving a dead card.
//
// Season dates and the youth button come from lib/seasons.ts, which every page
// reads. Winter camp appears here only while a session is open.
import { WINTER_SESSION_PRICE } from "@/lib/content/winterCamp";
import {
  FALL,
  type RegisterLink,
  WINTER_CAMP_URL,
  fallCta,
  fallLine,
  formatDates,
  hasEnded,
  openCampSessions,
} from "@/lib/seasons";
import { ADULT_CLASSES_REGISTRATION_URL } from "@/lib/content/adultProgram";

export type RegisterRoute = {
  eyebrow: string;
  title: string;
  who: string;
  season: string;
  cost?: string;
  body: string;
  cta: RegisterLink;
  detailLabel: string;
  detailHref: string;
};

export const REGISTER_CONTENT = {
  seo: {
    title: "Register | Coconut Grove Sailing Club Instructional Center",
    description:
      "Register for youth sailing, adult certification courses, or racing at the Coconut Grove Sailing Club Instructional Center on Biscayne Bay in Miami.",
  },
  hero: {
    breadcrumbCurrent: "Register",
    headline: "Register",
    subhead:
      "Choose a program. If you're not sure, tell us about the sailor and we'll suggest one.",
    locationChip: "Biscayne Bay · Coconut Grove",
  },
  help: {
    eyebrow: "Not sure which?",
    headline: "Start with the comparison table.",
    prose:
      "The parent guide has one table with the ages, days per week and fees for every youth program. It also covers safety and who does the teaching.",
    ctaLabel: "Read the parent guide →",
    ctaHref: "/programs/parent-guide",
    policiesPre: "Registering for camp? Read the ",
    policiesLinkText: "camp policies",
    policiesHref: "/camp-policies",
    policiesPost: " first. Refunds, weather and drop-off are covered there.",
    contactPre: "Still stuck? ",
    contactLinkText: "Tell us about the sailor",
    contactHref: "/contact",
    contactPost: " and we will reply within two days.",
  },
};

/** The cards on /register. Open camp dates lead once the fall season is over. */
export function registerRoutes(now: number = Date.now()): RegisterRoute[] {
  const sessions = openCampSessions(now);
  const camp: RegisterRoute[] = sessions.length
    ? [
        {
          eyebrow: "Youth camp",
          title: "Winter Break Camp",
          who: "Ages 6 to 16, no experience needed",
          season: sessions.map(formatDates).join(" and "),
          cost: `${WINTER_SESSION_PRICE} per session`,
          body: "Four-day camp, 8:30 AM drop-off to 3:30 PM pickup. Registration is handled on Clubspot.",
          cta: { label: "Register for winter camp", href: WINTER_CAMP_URL, external: true },
          detailLabel: "See the camp day and what to bring",
          detailHref: "/winter-camp",
        },
      ]
    : [];
  const youth: RegisterRoute[] = [
    {
      eyebrow: "Youth",
      title: "Youth Sailing",
      // "Ages 6 and up" is the youth page's own framing (seo + section headings).
      // 6-17 appears there only for Home School Sailing, so it is not the general bound.
      who: "Ages 6 and up",
      season: fallLine(now),
      body: "Optimist lessons, after-school sailing, windsurfing and wing foiling, plus the development classes that follow them.",
      cta: fallCta("Register for youth sailing", now),
      detailLabel: "See programs, schedules and fees",
      detailHref: "/programs/camps-coaching",
    },
  ];
  return [
    ...(hasEnded(FALL, now) ? [...camp, ...youth] : [...youth, ...camp]),
    {
      eyebrow: "Adult",
      title: "Adult Sailing",
      who: "18 and over, complete beginners welcome",
      season: "Courses run year round",
      body: "US Sailing certification courses from a first sail through Bareboat Cruising and Celestial Navigation, plus the Flying Scot program and clinics. Registration is handled on Clubspot.",
      cta: {
        label: "Register for adult classes",
        href: ADULT_CLASSES_REGISTRATION_URL,
        external: true,
      },
      detailLabel: "See courses, dates and instructors",
      detailHref: "/programs/adult-sailing",
    },
    {
      eyebrow: "Racing",
      title: "Racing Teams",
      // Sourced from the Race Team FAQ: "Sailors ages 10-18 who want to
      // compete. Entry is by tryout". The tryout is why there is no checkout.
      who: "Ages 10 to 18, entry by tryout",
      season: "Teams run on their own season",
      body: "Entry is by tryout. We hold an open practice each season, so a sailor can sail with the team before committing. Tell us about the sailor and a coach will reply.",
      cta: { label: "Talk to a coach", href: "/contact", external: false },
      detailLabel: "See the teams and the pathway",
      detailHref: "/programs/race-team",
    },
  ];
}

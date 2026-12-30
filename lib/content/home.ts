// Home page content — exact copy ported from prototype/index.html.
// Single source of truth — edit this file to change the page's copy.
import { FALL, canRegister, fallLine, formatDates, openCampSessions } from "@/lib/seasons";
import type { AnnouncementData } from "@/components/AnnouncementBanner";

export const HOME_CONTENT = {
  // Banner hidden until the client supplies fall campaign copy — the summer
  // camp message it carried was removed with the 2026 Fall Youth Sailing page.
  announcement: null as AnnouncementData | null,
  hero: {
    eyebrow: "Coconut Grove Sailing Club · Biscayne Bay · Since 1946",
    headlineLines: ["The", "Instructional", "Center"],
    modifier: "A 501(c)(3) nonprofit · Open to every sailor",
    subhead:
      "We teach children and adults to sail on Biscayne Bay. Beginners are welcome, and our racing teams compete internationally.",
    subheadEmphasis: "Eighty years of sailing, open to all.",
    // Punch list S1: registration leads, contact drops to secondary.
    // Punch list S1, closed 2026-10-11. The interim pointed at /programs
    // because two Clubspot registrations exist (youth fa7vTl77ap, adult
    // zzXFEJa92k) and one button cannot choose. Peter chose a landing page
    // over a direct link on 9 Oct, so this now goes to /register, which
    // carries all three routes and survives a season change.
    ctaLabel: "Register",
    ctaHref: "/register",
    ctaSecondaryLabel: "Sail with us",
    ctaSecondaryHref: "/contact",
    posterUrl: "/assets/hero-poster.jpg",
    videoUrl: "/assets/hero.mp4",
  },
  programs: {
    eyebrow: "Programs",
    headline: "Three ways to sail with us.",
    sub: "Our youth and adult programs run all year on Biscayne Bay. The same coaching staff teaches all three.",
    cards: [
      {
        href: "/programs/camps-coaching",
        mediaClass: "camps",
        title: "Youth Sailing",
        line: "Year-round lessons and seasonal camps for ages 6 and up. Beginners are welcome.",
      },
      {
        href: "/programs/race-team",
        mediaClass: "race",
        title: "Racing Teams",
        line: "Teams for sailors ages 10 to 18 who want to compete. Entry is by tryout. We offer private coaching here too.",
      },
      {
        href: "/programs/adult-sailing",
        mediaClass: "adult",
        title: "Adult Sailing",
        line: "Learn to sail, or build on what you already know. No racing required.",
      },
    ],
  },
  pathway: {
    tag: "For our youth race team",
    eyebrow: "The Pathway",
    headline: "Four stages for young racers.",
    prose1:
      "The stages are **Discover, Develop, Race and Beyond.** Every young racer on the team follows the same pathway. The High Performance Center is the top level.",
    prose2:
      "See the ages for each stage, what sailors learn, and what comes after the program.",
    ctaLabel: "Explore the Pathway →",
    ctaHref: "/programs/race-team#pathway",
    offRampPre: "Sailing as an adult? ",
    offRampLinkText: "Adults have their own track →",
    offRampHref: "/programs/adult-sailing",
  },
  about: {
    eyebrow: "About",
    headline: "Eighty years on Biscayne Bay.",
    prose1:
      "A small group of Miami sailors founded CGSC in **1946**. South Florida sailors of every level have trained here for 80 years.",
    prose2:
      "The Instructional Center is the club's sailing school. **We teach first-time sailors and coach racers up to Olympic campaigns.**",
    // Punch list Y4: this reach figure was buried in Rosa's signed letter on
    // /programs/camps-coaching. Surfaced here. The letter keeps its own copy —
    // removing that sentence leaves "keep that going" with no antecedent.
    prose3:
      "**Nearly 400 children and teens** came through our doors this past summer, many of them sailing for the first time.",
    ctaLabel: "Read the story →",
    ctaHref: "/about",
  },
  leadership: {
    eyebrow: "Leadership",
    headline: "The team behind the Center.",
    sub: "Two directors run the Instructional Center day to day.",
    people: [
      { name: "Maru Urban", role: "Director of Sailing Performance & Development" },
      { name: "Rosa Lamela", role: "Director of Programs & Development" },
    ],
    ctaLabel: "Meet the full team →",
    ctaHref: "/about#coaches",
  },
};

export type HomeContent = typeof HOME_CONTENT;

/** What is open today, shown beside the hero buttons. */
export function homeSeasonNotes(now: number = Date.now()): { text: string; href: string }[] {
  const sessions = openCampSessions(now);
  return [
    ...(canRegister(FALL, now)
      ? [{ text: fallLine(now), href: "/programs/camps-coaching" }]
      : []),
    ...(sessions.length
      ? [
          {
            text: `Winter Break Camp: ${sessions.map(formatDates).join(" and ")}`,
            href: "/winter-camp",
          },
        ]
      : []),
    { text: "Adult courses year-round", href: "/programs/adult-sailing" },
  ];
}

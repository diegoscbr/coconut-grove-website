// Programs (index) page content — exact copy ported from prototype/programs/index.html.
// Single source of truth — edit this file to change the page's copy.
export const PROGRAMS_INDEX_CONTENT = {
  hero: {
    breadcrumbLabel: "Home",
    breadcrumbHref: "/",
    breadcrumbCurrent: "Programs",
    headline: "Three ways to sail with us",
    subhead:
      "Our three programs cover every level, from a first time on the water to international competition. The same coaching staff teaches all three.",
    locationChip: "Biscayne Bay · Coconut Grove",
  },
  cards: {
    items: [
      {
        href: "/programs/adult-sailing",
        mediaClass: "adult",
        eyebrow: "No racing required",
        title: "Adult Sailing",
        line: "Weekly sessions for adults of all levels. Beginners are welcome, and we supply the boat.",
      },
      {
        href: "/programs/race-team",
        mediaClass: "race",
        eyebrow: "Competitive youth sailing",
        title: "Racing Teams",
        line: "Racing for juniors through high performance sailors, directed by Maru Urban. The stages are Discover, Develop, Race and Beyond.",
      },
      {
        href: "/programs/camps-coaching",
        mediaClass: "camps",
        eyebrow: "Fall enrollment open",
        title: "Youth Sailing",
        line: "Holiday camps, discovery weeks and private coaching. New young sailors start here, and camps run during school breaks.",
      },
    ],
  },
  fit: {
    eyebrow: "Where do you fit?",
    headline: "The CGSC pathway.",
    prose1:
      "The stages are **Discover, Develop, Race and Beyond.** New sailors start in Youth Sailing or Adult Sailing. Sailors who want to compete join the Racing Teams. The High Performance Center is the top level.",
    prose2:
      "The same coaches work with you at every stage, **so you don't start over when you move up.**",
    ctaLabel: "See the pathway →",
    ctaHref: "/programs/race-team#pathway",
  },
  coaches: {
    eyebrow: "The same coaches, every program",
    headline: "You keep the same coaches.",
    subPre:
      "We don't rotate coaches by program. The staff that runs Racing Teams also coaches the High Performance Center and the adult classes. ",
    subEm: "You stay with them as you move up.",
    people: [
      { name: "Maru Urban", role: "Director · Sailing Performance & Development" },
      { name: "Steve Mitchell", role: "High Performance Lead" },
      { name: "Rosa Lamela", role: "Director of Programs Development" },
      { name: "Orlando Gonzalez", role: "ILCA Coach" },
    ],
    ctaLabel: "Meet the full team →",
    ctaHref: "/about#coaches",
  },
  inquiry: {
    eyebrow: "Not sure which program?",
    headline: "We'll help you figure it out.",
    sub: "Tell us the sailor's age, experience and goals. A coach will reply within two days and suggest a program.",
    ctaLabel: "Inquire →",
    ctaHref: "/contact",
    // Punch list P1/P2 — the parent guide answers the credential and
    // cost questions before anyone has to call.
    guideLead: "Comparing options for a child? ",
    guideLinkText: "Read the parent guide →",
    guideHref: "/programs/parent-guide",
  },
};

export type ProgramsIndexContent = typeof PROGRAMS_INDEX_CONTENT;

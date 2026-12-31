// Racing Teams page content — exact copy ported from prototype/programs/race-team.html.
// Single source of truth — edit this file to change the page's copy.
export const RACE_TEAM_CONTENT = {
  hero: {
    breadcrumbHome: { label: "Home", href: "/" },
    breadcrumbPrograms: { label: "Programs", href: "/programs" },
    breadcrumbCurrent: "Racing Teams",
    h1: "Racing Teams",
    subheadPre: "The CGSC competitive pathway, junior to high performance. ",
    subheadEmphasis: "Discover. Develop. Race. Beyond.",
    subheadPost: " Director-led, year-round, on Biscayne Bay.",
    locationChip: "Biscayne Bay · Coconut Grove",
  },
  subnav: [
    { href: "#team", label: "The Team" },
    { href: "#methodology", label: "Methodology" },
    { href: "#pathway", label: "Pathway" },
    { href: "#coaches", label: "Coaches" },
    { href: "#regattas", label: "Regattas" },
    { href: "#faq", label: "FAQ" },
    { href: "#inquire", label: "Inquire" },
  ],
  intro: {
    eyebrow: "The Racing Teams",
    headline: "Youth racing on Biscayne Bay.",
    prose1:
      "The CGSC Racing Teams are the **Instructional Center's competitive program**. Sailors join as juniors and race in fleets on Biscayne Bay. They go on to college, national or Olympic-track competition. The same coaches work with them at every stage.",
    prose2: `We race **more than 30 regattas a season** in Miami, the Keys and the Bahamas, and on the circuits that lead to US Sailing's youth and college programs. **Maru Urban directs the High Performance Center**, our top level. It is for sailors who already race and want to go as far as they can.`,
  },
  bay: {
    eyebrow: "The Bay",
    headline: "We train all year.",
    prose1:
      "Biscayne Bay has **365 sailable days**, water that averages **76°F**, and no off-season. David Hughes trained on this water.",
    prose2Pre:
      "Our home dock at 2990 S. Bayshore Drive is a short sail from the racecourses of every major South Florida regatta. The Racing Teams practice on the same water they race on.",
    prose2Em: "",
    prose2Post: "",
  },
  methodology: {
    eyebrow: "Methodology",
    headline: "How we coach.",
    intro:
      "Our coaches use **five principles** to plan every practice, debrief and regatta brief.",
    methods: [
      {
        text: "**Watermanship first.** We teach sailors to read wind shifts, tides and currents before we teach tactics.",
      },
      {
        text: "**Coach the sailor.** We adjust the rig, the goals and the pressure for each sailor.",
      },
      {
        text: "**Learn by racing.** Sailors learn tactics in races, from a first regatta to Olympic trials.",
      },
      {
        text: "**Measure results.** We track wins, finishes against the fleet, and gains in position.",
      },
      {
        text: "**Repeat the basics.** Olympic medalists drill the basics, and so do our juniors.",
      },
    ],
  },
  pathway: {
    eyebrow: "The Pathway",
    headline: "The four stages.",
    sub: "Choose a stage to see the ages and what sailors do.",
    activeRung: "race",
    rungs: [
      {
        rung: "discover",
        name: "Discover",
        age: "Age 6–9",
        desc: "This is a sailor's first time on the water. They sail Optimist dinghies on calm days and learn by playing.",
        img: "/assets/pathway/discover.jpg",
        tint: "#1A3A8A",
      },
      {
        rung: "develop",
        name: "Develop",
        age: "Age 10–13",
        desc: "Sailors take charge of their own boat. They learn tactics and weather, and travel to their first overnight regattas.",
        img: "/assets/pathway/develop.jpg",
        tint: "#2A5179",
      },
      {
        rung: "race",
        name: "Race",
        age: "Age 14–18",
        desc: "Sailors race in national and international regattas. They represent the club and the United States.",
        img: "/assets/pathway/race.jpg",
        tint: "#0F2660",
      },
      {
        rung: "beyond",
        name: "Beyond",
        age: "After the program",
        desc: "Sailors leave the program with the skills to compete at the highest levels of the sport if they choose to. The club has hosted major international and Olympic-class events, so sailors can see that level of racing on Biscayne Bay.",
        img: "/assets/pathway/beyond.jpg",
        tint: "#142A66",
        link: {
          label: "ISAF Sailing World Cup Miami, raced on Biscayne Bay →",
          href: "https://www.yachtsandyachting.com/news/167796/ISAF-Sailing-World-Cup-Miami-overall",
        },
      },
    ],
  },
  coaches: {
    eyebrow: "Coaches",
    headlinePre: "Coached at ",
    headlineEm: "every level",
    headlinePost: " of the sport.",
    prose1:
      "Our racing coaches have worked with youth fleets, college nationals, World Sailing circuits and Olympic campaigns. They coach on the same water our sailors race on.",
    prose2:
      "**The same staff coaches the Racing Teams and the High Performance Center.** A sailor keeps the same coaches from the first regatta to the last.",
    rosterLabel: "Meet the coaches →",
    rosterHref: "/about#coaches",
  },
  regattas: {
    eyebrow: "Selected regattas",
    headline: "Where we race.",
    sub: "These are a few of the more than 30 regattas we race each season. A Racing Teams sailor usually enters 12 to 18 a year. The calendar lists the rest.",
    cards: [
      {
        datePre: "April 10–12, 2026",
        dateTbd: "",
        name: "Don Q Rum Keg Regatta",
        meta: "Snipe class · Hosted by CGSC · Biscayne Bay",
        verified: "Confirmed",
      },
      {
        datePre: "Late December ",
        dateTbd: "date TBD",
        name: "Orange Bowl International Youth",
        meta: "Optimist / 420 / Laser / 29er · Coral Reef Yacht Club & CGSC",
        verified: "",
      },
      {
        datePre: "Summer ",
        dateTbd: "date TBD",
        name: "Optimist Red, White & Blue",
        meta: "National Optimist regatta · CGSC host weekend",
        verified: "",
      },
      {
        datePre: "Fall ",
        dateTbd: "date TBD",
        name: "CGSC Team Race Invitational",
        meta: "3-on-3 team racing · College & high-school fleets",
        verified: "",
      },
    ],
    ctaLabel: "See the full calendar →",
    ctaHref: "/calendar",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Common questions.",
    items: [
      {
        q: "Who are the Racing Teams for?",
        a: "Sailors ages 10–18 who want to compete. Entry is by tryout. We hold an open practice each season, so sailors can try the team before committing.",
      },
      {
        q: "What boats do you sail?",
        a: "Younger juniors sail the Optimist. Sailors move to the 420 and the Laser through the Race stage. High Performance Center sailors sail Olympic-class boats such as the 49er, ILCA and FX, and travel boats when a campaign needs them.",
      },
      {
        q: "How does year-round training work?",
        a: "Practices run 3–4 days per week year-round. Sessions adjust to school schedules during the year and step up to longer days during summer and winter breaks. Race weekends are roughly two per month.",
      },
      {
        q: "How is it different from the Junior Academy?",
        a: "There is no separate Junior Academy. The Racing Teams are the junior development program at CGSC. Every racing sailor starts here. Younger and newer sailors start in the Discover and Develop stages. The Youth Sailing program is for casual or seasonal sailing.",
      },
      {
        q: "Can my child try before committing?",
        a: "Yes. Open practices happen multiple times a season, and we run discovery weeks during school breaks. Contact us and Maru or Rosa will reply.",
      },
      {
        q: "What's the path beyond CGSC?",
        a: "Sailors can go on to college sailing, US Sailing youth and senior teams, and Olympic or professional campaigns. The High Performance Center prepares them for that step.",
      },
    ],
  },
  manifesto: {
    ariaLabel: "Racing Teams manifesto",
    lines: [
      { text: "Read the wind.", accent: false },
      { text: "Trim your sails.", accent: true },
      { text: "Win the race.", accent: false },
    ],
  },
  inquiry: {
    eyebrow: "Join the team",
    headline: "Ready to race?",
    sub: "Tell us about the sailor and a coach will reply within two days. We schedule open practices and discovery weeks regularly.",
    ctaLabel: "Contact us to get started →",
    ctaHref: "/contact",
  },
};

export type RaceTeamContent = typeof RACE_TEAM_CONTENT;

// About page content — exact copy ported from prototype/about.html.
// Single source of truth — edit this file to change the page's copy.
export const ABOUT_CONTENT = {
  hero: {
    breadcrumbHomeLabel: "Home",
    breadcrumbHomeHref: "/",
    breadcrumbSep: "/",
    breadcrumbCurrent: "About",
    headline: "About the Instructional Center",
    subheadPre: "Eighty years on Biscayne Bay. ",
    subheadEm: "Meet the coaches and read our history.",
    subheadPost: "",
    locationChip: "Biscayne Bay · Coconut Grove",
  },
  subnav: {
    items: [
      { href: "#coaches", label: "Coaches", active: true },
      { href: "#heritage", label: "Mission", active: false },
    ],
  },
  coaches: {
    eyebrow: "The coaches",
    // Roster, titles, and tiering follow the client's "CGSCIC Coaching Staff"
    // organizational chart, 2026–2027 season. The chart's boxes collapse into
    // four bands by seniority: leadership, the coaches who head a fleet
    // ("Head" in their chart title), the rest of the coaching staff, and
    // Fleet Operations — which the chart keeps separate from coaching.
    // `lead` renders the band as a wider grid with larger portraits.
    // Nicknames stay inline in the name: that string is the lookup key for
    // lib/coachPhotos.ts, so the two must match byte for byte.
    tiers: [
      {
        label: "Leadership",
        lead: true,
        people: [
          {
            name: "Maru Urban",
            role: "Director · Sailing Performance & Development · ILCA Coach · High School Head Coach & C420 Instructor",
          },
          {
            name: "Rosa Lamela",
            role: "Director · Programs & Development · Opti Learn to Sail Coach",
          },
        ],
      },
      {
        label: "Head Coaches",
        lead: false,
        people: [
          { name: 'Diunieski "Koki" Gutierrez', role: "Head Opti RWB Coach" },
          { name: "Aish Nedunchezhiyan", role: "Head Green Fleet Coach" },
          { name: "Orlando Gonzalez", role: "Head ILCA Coach" },
          { name: "Justin Louden", role: "Head C420 Coach & High School Coach" },
          { name: "Norlem Garcia", role: "Head Windsurf & Wing Foil Coach" },
        ],
      },
      {
        label: "Coaching Staff",
        lead: false,
        people: [
          { name: "Steve Mitchell", role: "High Performance Coach · ILCA/RWB" },
          { name: "Raul Ramos", role: "Opti RWB Coach" },
          { name: 'Luis Orlando "Kope" Novoa', role: "Green Fleet Coach" },
          { name: "Halsey Richartz", role: "High School Regatta Coach" },
          { name: "Sebastian Lopez", role: "Opti Learn to Sail Coach" },
          { name: "Alastar Cook", role: "Opti Learn to Sail Coach" },
          { name: "Oscar Sanchez Barreto", role: "Opti Intermediate Development Coach" },
          { name: "Michelle Perera", role: "Opti Intermediate Coach" },
          { name: "Alex Figueroa", role: "ILCA Development Coach" },
          { name: "Erick Demario", role: "C420 Development Coach" },
        ],
      },
      {
        label: "Fleet Operations",
        lead: false,
        people: [
          { name: "Jonathan Rodriguez", role: "Powerboat Fleet Operations Manager" },
        ],
      },
    ],
    ctaLabel: "Schedule a coach conversation →",
    ctaHref: "/contact",
  },
  heritage: {
    eyebrow: "Heritage",
    headline: "Founded on Biscayne Bay in 1946.",
    prose1:
      "A small group of Miami sailors founded the Coconut Grove Sailing Club in **1946**. They had a shack, but no clubhouse and no moorings. Early members anchored their boats in the bay, and **volunteers ran the club**. They loved sailing and Biscayne Bay, and they were committed to community service.",
    prose2:
      "They wanted to create a **safe, welcoming place to teach sailing**, especially to children. They also organized regattas to bring the community together on the water.",
    prose3:
      "Today CGSC has a **full-service mooring field**, a sailing school and racing teams. Thousands of people have learned to sail here. We welcome first-time sailors and sailors returning for another season.",
  },
  mission: {
    eyebrow: "The mission",
    headline: "Sailors at every level.",
    prose1:
      "We are a nonprofit that works to **advance the sport of sailing and open it to more people**. We welcome new sailors and preserve Coconut Grove's sailing tradition. We teach every level to the **highest national standards** for safety, instruction and seamanship.",
    prose2:
      "The CGSC Instructional Center takes sailors of any level and any age and **helps them reach the next level**. Some want to sail a Friday-night cruise. Some want to run an Olympic campaign. We coach both.",
    prose3:
      "We group programs by stage. **Youth Sailing leads to the Racing Teams, and the Racing Teams lead to the High Performance Center.** Adult Sailing has the same coaches and standards, at a different pace.",
  },
  inquiry: {
    eyebrow: "Come see the dock",
    headline: "Open houses, drop-ins and demo sails.",
    sub: "We schedule open houses regularly. Demo sails are by appointment.",
    ctaLabel: "Ask about a visit →",
    ctaHref: "/contact",
  },
};

export type AboutContent = typeof ABOUT_CONTENT;

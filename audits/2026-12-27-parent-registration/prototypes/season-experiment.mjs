// Runs the season experiment. Usage: node season-experiment.mjs
// Counts, per simulated date: FALSE = the page offers or describes an ended season as current.
// MISSED = a season that has not ended is absent from Home or Register.
// The oracle below reads dates directly and does not use statusOf().
import { SEASONS, currentSeasons } from "./season.mjs";

const LAST_DEPLOY = "2026-11-13"; // GitHub deployments API, latest production deployment

const DATES = [
  ["before fall", "2026-08-01T12:00:00-04:00"],
  ["during fall", "2026-10-15T12:00:00-04:00"],
  ["1 min after fall ends", "2026-12-14T00:01:00-05:00"],
  ["between fall and camp", "2026-12-17T12:00:00-05:00"],
  ["during session 1", "2026-12-22T12:00:00-05:00"],
  ["today, between sessions", "2026-12-27T12:00:00-05:00"],
  ["last hour of session 2", "2026-12-31T23:00:00-05:00"],
  ["after everything", "2027-01-05T12:00:00-05:00"],
];

// What today's hand-written copy says, whatever the date. [surface, season it presents as current]
const BY_HAND = [
  ["Home note", "fall"], ["Register: season row", "fall"], ["Register: button", "fall"],
  ["Youth: heading and dates", "fall"], ["Youth: button", "fall"], ["Programs: enrollment badge", "fall"],
  ["Parent guide: button", "fall"], ["Winter page: session 1 card", "winter1"], ["Winter page: session 2 card", "winter2"],
];
const FRONT = (surface) => /^(Home|Register)/.test(surface);
const fromDates = (now) =>
  currentSeasons(now).flatMap((s) => [
    ["Home note", s.id], ["Register: card", s.id],
    ...(s.id === "fall" ? BY_HAND.slice(3, 7) : [[`Winter page: ${s.id}`, s.id]]),
  ]);

const ends = { fall: Date.parse("2026-12-14T05:00:00Z"), winter1: Date.parse("2026-12-25T05:00:00Z"), winter2: Date.parse("2027-01-01T05:00:00Z") };
function score(claims, now) {
  const wrong = claims.filter(([, id]) => now >= ends[id]).length;
  const live = SEASONS.filter((s) => now < ends[s.id]);
  const missed = live.filter((s) => !claims.some(([surface, id]) => FRONT(surface) && id === s.id)).length;
  return `${wrong} false, ${missed} missed`;
}

const rows = DATES.map(([label, iso]) => {
  const now = new Date(iso);
  const expired = Object.values(ends).some((end) => now >= end);
  return {
    date: label,
    "A by hand": score(BY_HAND, now),
    "B from dates": score(fromDates(now), now),
    // The check can only run during a build. With no deploy, visitors see exactly A.
    "C by hand + build check": score(BY_HAND, now),
    "C if someone deploys": expired ? "build fails" : "build passes",
  };
});
console.log(`Last production deploy: ${LAST_DEPLOY}`);
console.table(rows);

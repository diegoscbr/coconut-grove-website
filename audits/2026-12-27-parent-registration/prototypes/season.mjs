// Prototype: one record per season; every page asks this file what is true today.
// Dates are the ones already published in lib/content. "ended" means the published
// last day has passed in Miami. It does NOT mean registration is closed or open:
// only the club and Clubspot know that (see "Ask the club" in the report).

const FALL = "https://theclubspot.com/register/camp/fa7vTl77ap/class";
const WINTER = "https://theclubspot.com/register/camp/euGCmzrjBY/class";

export const SEASONS = [
  { id: "fall", name: "Fall youth season", dates: "August 29 – December 13", start: "2026-08-29", end: "2026-12-13", page: "/programs/camps-coaching", register: FALL },
  { id: "winter1", name: "Winter Break Camp, Session 1", dates: "December 21–24", start: "2026-12-21", end: "2026-12-24", page: "/winter-camp", register: WINTER },
  { id: "winter2", name: "Winter Break Camp, Session 2", dates: "December 28–31", start: "2026-12-28", end: "2026-12-31", page: "/winter-camp", register: WINTER },
];

/** Calendar date in Miami as YYYY-MM-DD. Comparing strings avoids UTC and daylight-saving slips. */
export function miamiDay(now) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

export function statusOf(season, now) {
  const today = miamiDay(now);
  if (today < season.start) return "upcoming";
  return today > season.end ? "ended" : "running";
}

/** Seasons that have not ended, soonest first. */
export function currentSeasons(now, seasons = SEASONS) {
  return seasons
    .filter((s) => statusOf(s, now) !== "ended")
    .sort((a, b) => a.start.localeCompare(b.start));
}

export function seasonLine(season, now) {
  return statusOf(season, now) === "running"
    ? `${season.name} runs through ${season.dates.split("–").pop().trim().replace(/^(\d)/, "December $1")}`
    : `${season.name}: ${season.dates}`;
}

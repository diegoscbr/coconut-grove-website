// Every dated youth season, in one place. Pages ask this file what is current,
// so nobody has to remember to edit them when a season ends.
//
// To add a season: add a record here. To close one before its last day (full,
// or closed by the club): set `registrationClosed: true`.
//
// Call these functions while a page renders, never at the top of a module: a
// module runs once, but pages re-render hourly (app/(site)/layout.tsx). After a
// season ends, the first visitor can still get the previous copy of the page.

export type Season = {
  name: string;
  /** First and last day in Miami, YYYY-MM-DD. */
  start: string;
  end: string;
  registrationUrl: string;
  registrationClosed?: boolean;
};

export const FALL: Season = {
  name: "Fall youth season",
  start: "2026-08-29",
  end: "2026-12-13",
  registrationUrl: "https://theclubspot.com/register/camp/fa7vTl77ap/class",
};

export const WINTER_CAMP_URL = "https://theclubspot.com/register/camp/euGCmzrjBY/class";

export const WINTER_1: Season = {
  name: "Session 1",
  start: "2026-12-21",
  end: "2026-12-24",
  registrationUrl: WINTER_CAMP_URL,
};

export const WINTER_2: Season = {
  name: "Session 2",
  start: "2026-12-28",
  end: "2026-12-31",
  registrationUrl: WINTER_CAMP_URL,
};

/** Today's date in Miami. YYYY-MM-DD strings compare correctly as text. */
export function miamiDay(now: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

export function hasEnded(season: Season, now: number = Date.now()): boolean {
  return miamiDay(now) > season.end;
}

export function canRegister(season: Season, now: number = Date.now()): boolean {
  return !season.registrationClosed && !hasEnded(season, now);
}

/** Winter camp sessions a parent can still sign up for. */
export function openCampSessions(now: number = Date.now()): Season[] {
  return [WINTER_1, WINTER_2].filter((session) => canRegister(session, now));
}

/** "2026-12-13" becomes "December 13". */
export function formatDay(day: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));
}

/** "December 21–24", or "August 29 – December 13" across months. */
export function formatDates({ start, end }: { start: string; end: string }): string {
  return start.slice(0, 7) === end.slice(0, 7)
    ? `${formatDay(start)}–${Number(end.slice(8))}`
    : `${formatDay(start)} – ${formatDay(end)}`;
}

/** One line on the fall season, true on any date. */
export function fallLine(now: number = Date.now()): string {
  if (hasEnded(FALL, now)) return `Fall season ended ${formatDay(FALL.end)}`;
  if (FALL.registrationClosed) return "Fall registration is closed";
  return miamiDay(now) < FALL.start
    ? `Fall season: ${formatDates(FALL)}`
    : `Fall season runs through ${formatDay(FALL.end)}`;
}

/** The menu link to winter camp, or null when no session is open. */
export function campLink(now: number = Date.now()): { label: string; href: string } | null {
  return openCampSessions(now).length
    ? { label: "Winter Break Camp", href: "/winter-camp" }
    : null;
}

export type RegisterLink = { label: string; href: string; external: boolean };

/** The button for fall programs. After the season it becomes a question, not a dead end. */
export function fallCta(label: string, now: number = Date.now()): RegisterLink {
  return canRegister(FALL, now)
    ? { label, href: FALL.registrationUrl, external: true }
    : { label: "Ask about the next season", href: "/contact", external: false };
}

/** Where the phone bar's Register button goes on pages with their own registration. */
export function registerTargets(now: number = Date.now()): Record<string, string> {
  const [camp] = openCampSessions(now);
  return {
    "/register": "#choices",
    ...(canRegister(FALL, now) ? { "/programs/camps-coaching": FALL.registrationUrl } : {}),
    ...(camp ? { "/winter-camp": camp.registrationUrl } : {}),
  };
}

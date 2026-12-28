// Fails if a season is shown before or after it should be.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FALL, campLink, canRegister, fallCta, fallLine, formatDates, openCampSessions, registerTargets,
} from "../lib/seasons.ts";

const at = (iso) => Date.parse(iso);
const names = (iso) => openCampSessions(at(iso)).map((s) => s.name);

test("fall closes at midnight in Miami, not in UTC", () => {
  assert.equal(canRegister(FALL, at("2026-12-13T23:59:00-05:00")), true);
  assert.equal(canRegister(FALL, at("2026-12-14T00:01:00-05:00")), false);
});

test("fall text and button change with the date", () => {
  assert.equal(fallLine(at("2026-08-01T12:00:00-04:00")), "Fall season: August 29 – December 13");
  assert.equal(fallLine(at("2026-10-15T12:00:00-04:00")), "Fall season runs through December 13");
  assert.equal(fallLine(at("2026-12-27T12:00:00-05:00")), "Fall season ended December 13");
  assert.equal(fallCta("Register", at("2026-10-15T12:00:00-04:00")).external, true);
  assert.equal(fallCta("Register", at("2026-12-27T12:00:00-05:00")).href, "/contact");
});

test("each camp session disappears after its last day", () => {
  assert.deepEqual(names("2026-12-20T12:00:00-05:00"), ["Session 1", "Session 2"]);
  assert.deepEqual(names("2026-12-27T12:00:00-05:00"), ["Session 2"]);
  assert.deepEqual(names("2027-01-01T00:01:00-05:00"), []);
  assert.equal(campLink(at("2027-01-01T00:01:00-05:00")), null);
});

test("a season can be closed early", () => {
  assert.equal(canRegister({ ...FALL, registrationClosed: true }, at("2026-10-15T12:00:00-04:00")), false);
});

test("the phone bar never sends a parent to an ended season", () => {
  assert.deepEqual(registerTargets(at("2027-01-05T12:00:00-05:00")), { "/register": "#choices" });
});

test("date ranges read naturally", () => {
  assert.equal(formatDates({ start: "2026-12-21", end: "2026-12-24" }), "December 21–24");
  assert.equal(formatDates(FALL), "August 29 – December 13");
});

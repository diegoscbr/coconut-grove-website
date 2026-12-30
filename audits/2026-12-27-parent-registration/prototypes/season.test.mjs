import test from "node:test";
import assert from "node:assert/strict";
import { SEASONS, statusOf, currentSeasons } from "./season.mjs";

const [fall, winter1, winter2] = SEASONS;
const at = (iso) => new Date(iso);

test("before, during and after the fall season", () => {
  assert.equal(statusOf(fall, at("2026-08-01T12:00:00-04:00")), "upcoming");
  assert.equal(statusOf(fall, at("2026-10-15T12:00:00-04:00")), "running");
  assert.equal(statusOf(fall, at("2026-12-17T12:00:00-05:00")), "ended");
});

test("the switch happens at midnight in Miami, not midnight UTC", () => {
  assert.equal(statusOf(fall, at("2026-12-13T23:59:00-05:00")), "running");
  assert.equal(statusOf(fall, at("2026-12-14T00:01:00-05:00")), "ended");
  assert.equal(statusOf(winter2, at("2026-12-31T23:59:00-05:00")), "running");
});

test("between the two camp sessions, only session 2 is current", () => {
  assert.deepEqual(currentSeasons(at("2026-12-27T12:00:00-05:00")).map((s) => s.id), ["winter2"]);
  assert.equal(statusOf(winter1, at("2026-12-27T12:00:00-05:00")), "ended");
});

test("after everything, nothing is current", () => {
  assert.deepEqual(currentSeasons(at("2027-01-05T12:00:00-05:00")), []);
});

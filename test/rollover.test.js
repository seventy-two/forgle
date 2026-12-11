import { test } from "node:test";
import assert from "node:assert/strict";
import { dayKey, msUntilNextDay, addDays, DAY_START_HOUR } from "../game.js";

test("the day moves on at 5am UK time, in GMT", () => {
  assert.equal(DAY_START_HOUR, 5);
  // 11 Dec 2026 is GMT: 5am UK is 05:00 UTC.
  assert.equal(dayKey(new Date("2026-12-11T00:30:00Z")), "2026-12-10");
  assert.equal(dayKey(new Date("2026-12-11T04:59:59Z")), "2026-12-10");
  assert.equal(dayKey(new Date("2026-12-11T05:00:00Z")), "2026-12-11");
  assert.equal(dayKey(new Date("2026-12-11T23:59:59Z")), "2026-12-11");
});

test("the day moves on at 5am UK time, in BST", () => {
  // 1 Jul 2026 is BST: 5am UK is 04:00 UTC.
  assert.equal(dayKey(new Date("2026-06-30T23:30:00Z")), "2026-06-30"); // 00:30 BST
  assert.equal(dayKey(new Date("2026-07-01T03:59:59Z")), "2026-06-30"); // 04:59 BST
  assert.equal(dayKey(new Date("2026-07-01T04:00:00Z")), "2026-07-01"); // 05:00 BST
  assert.equal(dayKey(new Date("2026-07-01T23:30:00Z")), "2026-07-01"); // 00:30 BST on the 2nd
});

test("the day moves on at 5am on the days the clocks change", () => {
  // 29 Mar 2026: clocks go forward at 01:00 UTC.
  assert.equal(dayKey(new Date("2026-03-29T03:59:00Z")), "2026-03-28");
  assert.equal(dayKey(new Date("2026-03-29T04:00:00Z")), "2026-03-29");
  // 25 Oct 2026: clocks go back at 01:00 UTC.
  assert.equal(dayKey(new Date("2026-10-25T04:59:00Z")), "2026-10-24");
  assert.equal(dayKey(new Date("2026-10-25T05:00:00Z")), "2026-10-25");
});

test("msUntilNextDay counts down to the next 5am UK time", () => {
  // GMT
  assert.equal(msUntilNextDay(new Date("2026-12-11T04:59:00Z")), 60000);
  assert.equal(msUntilNextDay(new Date("2026-12-11T05:00:00Z")), 86400000);
  assert.equal(msUntilNextDay(new Date("2026-12-10T23:00:00Z")), 6 * 3600000);
  // BST
  assert.equal(msUntilNextDay(new Date("2026-07-01T03:59:00Z")), 60000);
  assert.equal(msUntilNextDay(new Date("2026-07-01T04:00:00Z")), 86400000);
  // Across a clock change: 23 hours from 5am GMT to 5am BST, 25 back.
  assert.equal(msUntilNextDay(new Date("2026-03-28T05:00:00Z")), 23 * 3600000);
  assert.equal(msUntilNextDay(new Date("2026-10-24T04:00:00Z")), 25 * 3600000);
});

test("addDays steps calendar days", () => {
  assert.equal(addDays("2026-12-11", -1), "2026-12-10");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-29", 1), "2026-03-30");
});

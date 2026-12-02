import test from "node:test";
import assert from "node:assert/strict";
import { COUNTDOWN_TARGET, getCountdownParts } from "../src/countdown.mjs";

test("target is 10:00 in Sao Paulo's UTC-3 offset", () => {
  assert.equal(COUNTDOWN_TARGET, Date.UTC(2026, 11, 4, 13));
});

test("calculates every countdown unit independently of local timezone", () => {
  const oneDayAndTwoSecondsBefore = getCountdownParts(COUNTDOWN_TARGET - 86402000);
  assert.deepEqual(oneDayAndTwoSecondsBefore, {
    days: 1,
    hours: 0,
    minutes: 0,
    seconds: 2,
    complete: false,
  });
});

test("clamps at zero and marks the countdown complete at or after the target", () => {
  assert.deepEqual(getCountdownParts(COUNTDOWN_TARGET), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    complete: true,
  });
  assert.equal(getCountdownParts(COUNTDOWN_TARGET + 1000).complete, true);
});

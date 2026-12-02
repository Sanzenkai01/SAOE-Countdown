export const COUNTDOWN_TARGET = Date.parse("2026-12-04T10:00:00-03:00");

export function getCountdownParts(now = Date.now()) {
  const remaining = Math.max(0, COUNTDOWN_TARGET - now);
  const seconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    complete: remaining === 0,
  };
}

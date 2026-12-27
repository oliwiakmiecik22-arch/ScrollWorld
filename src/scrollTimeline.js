// Native scroll advances through the complete, unchanged 81-second master.
export function timeAtProgress(progress) {
  return Math.max(0, Math.min(1, progress)) * 81;
}

// Move towards the newest scroll target using elapsed time, not display refresh
// rate. Never overshoot, and settle exactly so a paused scroll does not drift.
export function nextSeekTime(current, target, elapsedMs) {
  const end = Math.max(0, Math.min(80.9583, target));
  const delta = end - current;
  if (Math.abs(delta) <= 1 / 48) return end;
  const elapsed = Math.max(1, Math.min(80, elapsedMs));
  const next = current + delta * (1 - Math.exp(-elapsed / 120));
  return Math.abs(end - next) <= 1 / 48 ? end : next;
}

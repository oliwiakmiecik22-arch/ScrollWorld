// Native scroll advances through the complete, unchanged 81-second master.
export function timeAtProgress(progress) {
  return Math.max(0, Math.min(1, progress)) * 81;
}

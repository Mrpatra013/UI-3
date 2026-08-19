/**
 * One requestAnimationFrame loop for the whole app.
 *
 * Everything that needs per-frame work registers here instead of starting its
 * own rAF: Lenis (raf callbacks), the spring solver (springs), and scroll-driven
 * effects like parallax (frame callbacks). Each register* call returns an
 * unregister function so React effects can clean up.
 */
const rafCallbacks = new Set();
const springs = new Set();
const frameCallbacks = new Set();

let running = false;
let lastTime = 0;

function tick(time) {
  const dt = Math.min((time - lastTime) / 1000, 1 / 30);
  lastTime = time;

  for (const cb of rafCallbacks) cb(time);
  for (const spring of springs) spring.step(dt);
  for (const cb of frameCallbacks) cb();

  requestAnimationFrame(tick);
}

export function startFrameLoop() {
  if (running) return;
  running = true;
  lastTime = performance.now();
  requestAnimationFrame(tick);
}

export function registerRaf(callback) {
  rafCallbacks.add(callback);
  return () => rafCallbacks.delete(callback);
}

export function registerSpring(spring) {
  springs.add(spring);
  return () => springs.delete(spring);
}

export function registerFrameCallback(callback) {
  frameCallbacks.add(callback);
  return () => frameCallbacks.delete(callback);
}

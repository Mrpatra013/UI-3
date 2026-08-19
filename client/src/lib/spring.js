/**
 * Minimal critically-tuned spring solver.
 *
 * `initial` is an object of numeric channels (x, y, scale, rotate, opacity);
 * `apply` receives the live state every frame. Stepping is driven by the shared
 * frame loop, so a spring only costs work while it is active.
 */
export function createSpring(initial, config, apply) {
  const state = {};
  const velocity = {};
  const target = {};

  for (const key in initial) {
    state[key] = initial[key];
    velocity[key] = 0;
    target[key] = initial[key];
  }

  const tension = config?.tension ?? 170;
  const friction = config?.friction ?? 26;

  const spring = {
    state,
    target,
    active: false,

    /** Animate towards `next`. */
    set(next) {
      Object.assign(target, next);
      spring.active = true;
    },

    /** Snap straight to `next` (or to the current target) with no motion. */
    jump(next) {
      if (next) Object.assign(target, next);
      Object.assign(state, target);
      for (const key in velocity) velocity[key] = 0;
      spring.active = false;
      apply(state);
    },

    step(dt) {
      if (!spring.active) return;
      let moving = false;
      for (const key in state) {
        const delta = state[key] - target[key];
        const accel = -tension * delta - friction * velocity[key];
        velocity[key] += accel * dt;
        state[key] += velocity[key] * dt;
        if (Math.abs(state[key] - target[key]) > 0.0015 || Math.abs(velocity[key]) > 0.0015) moving = true;
      }
      if (!moving) {
        Object.assign(state, target);
        for (const key in velocity) velocity[key] = 0;
        spring.active = false;
      }
      apply(state);
    },
  };

  apply(state);
  return spring;
}

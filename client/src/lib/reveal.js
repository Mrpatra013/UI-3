import { EASE } from "./easing.js";
import { REDUCED } from "./env.js";

/** The inner <i> nodes rendered by <SplitText />, in document order. */
export function getRevealNodes(el) {
  if (!el) return [];
  return [...el.querySelectorAll(".clip > i, .clip-line > i, .fadeword > i")];
}

/**
 * Play a staggered mask reveal on a set of inner nodes.
 * Uses CSS transitions (not springs) so long text stays cheap.
 */
export function playReveal(nodes, options = {}) {
  if (!nodes.length) return;
  const {
    stagger = 120,
    baseDelay = 0,
    duration = 950,
    easing = EASE.easeOutExpo,
    fromY = "115%",
  } = options;

  for (const node of nodes) {
    node.style.transition = "none";
    node.style.transform = `translateY(${fromY})`;
    node.style.opacity = "0";
  }

  // Force a reflow so the reset above is not batched away with the play below.
  void nodes[0].offsetWidth;

  nodes.forEach((node, i) => {
    const delay = baseDelay + i * stagger;
    const dur = REDUCED ? 1 : duration;
    node.style.transition = `transform ${dur}ms ${easing} ${delay}ms, opacity ${dur}ms ${easing} ${delay}ms`;
    node.style.transform = "translateY(0)";
    node.style.opacity = "1";
  });
}

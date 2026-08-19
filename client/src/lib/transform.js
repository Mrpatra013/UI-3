/** Compose a spring state into a single GPU-friendly transform string. */
export function transformOf(state) {
  const x = state.x ?? 0;
  const y = state.y ?? 0;
  const scale = state.scale ?? 1;
  const rotate = state.rotate ?? 0;
  return `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
}

/** Spring `apply` that writes transform (and opacity, when present) to a ref'd node. */
export function applyToRef(ref) {
  return (state) => {
    const el = ref.current;
    if (!el) return;
    if ("opacity" in state) el.style.opacity = String(state.opacity);
    el.style.transform = transformOf(state);
  };
}

/** Spring `apply` that only touches opacity — for crossfades that must not fight a transform. */
export function applyOpacityToRef(ref) {
  return (state) => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = String(state.opacity);
  };
}

import { useCallback, useEffect, useRef, useState } from "react";
import CollectionCard from "./CollectionCard.jsx";
import Dots from "../../common/Dots.jsx";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";
import { useReady } from "../../../context/UIContext.jsx";

const AUTOPLAY_MS = 3800;

/** Auto-rotating gear cards in the hero, with a crossfade between slides. */
export default function CollectionSlider({ items }) {
  const wrapRef = useRef(null);
  useInViewSpring(
    wrapRef,
    { opacity: 0, y: 28 },
    { opacity: 1, y: 0 },
    { tension: 200, friction: 26 },
    { delay: 650, gateReady: true }
  );

  const ready = useReady();
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const indexRef = useRef(0);
  const exitKey = useRef(0);
  const startedRef = useRef(false);

  const goTo = useCallback(
    (next) => {
      if (next === indexRef.current) return;
      exitKey.current += 1;
      startedRef.current = true;
      setLeaving({ item: items[indexRef.current], key: exitKey.current });
      indexRef.current = next;
      setIndex(next);
    },
    [items]
  );

  useEffect(() => {
    if (!ready || items.length < 2) return;
    const timer = setInterval(() => goTo((indexRef.current + 1) % items.length), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [ready, items.length, goTo]);

  return (
    <div className="collection inview" ref={wrapRef}>
      <div className="collection-stage">
        <CollectionCard key={`slide-${index}`} item={items[index]} instant={!startedRef.current} />
        {leaving && (
          <CollectionCard
            key={`leaving-${leaving.key}`}
            item={leaving.item}
            leaving
            onExited={() => setLeaving((current) => (current?.key === leaving.key ? null : current))}
          />
        )}
      </div>
      <Dots count={items.length} active={index} onPick={goTo} tone="light" label="Collection slides" />
    </div>
  );
}

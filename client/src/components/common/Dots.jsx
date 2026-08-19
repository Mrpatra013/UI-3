import "./ui.css";

/** Slider pagination dots. The active dot stretches into a bar. */
export default function Dots({ count, active, onPick, tone = "dark", label = "Slides" }) {
  return (
    <div className={`dots ${tone}`} role="tablist" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-label={`Go to slide ${i + 1}`}
          aria-current={String(i === active)}
          onClick={() => onPick(i)}
        >
          <i />
        </button>
      ))}
    </div>
  );
}

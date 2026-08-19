import { forwardRef, Fragment } from "react";

/**
 * Renders text as reveal-ready boxes:
 *   mode="words" → per-word clip masks (headlines)
 *   mode="lines" → per-line clip masks (stacked headings)
 *   mode="fade"  → per-word fade-up boxes (body copy)
 *
 * The animation itself is played by useRevealOnView / useRevealOnReady, which
 * find the inner <i> nodes through a ref on this element.
 */
const SplitText = forwardRef(function SplitText(
  { as: Tag = "span", text, lines, mode = "words", ...rest },
  ref
) {
  if (mode === "lines") {
    return (
      <Tag ref={ref} {...rest}>
        {(lines ?? []).map((line, i) => (
          <span className="clip-line" key={`${line}-${i}`}>
            <i>{line}</i>
          </span>
        ))}
      </Tag>
    );
  }

  const words = String(text ?? "").split(/\s+/).filter(Boolean);
  const boxClass = mode === "fade" ? "fadeword" : "clip";

  return (
    <Tag ref={ref} {...rest}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className={boxClass}>
            <i>{word}</i>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
});

export default SplitText;

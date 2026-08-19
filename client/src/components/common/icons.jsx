import { forwardRef } from "react";

const strokeProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

/** The Baseline ball mark. */
export const BrandMark = forwardRef(function BrandMark(props, ref) {
  return (
    <svg ref={ref} {...strokeProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M4.8 5.6A9 9 0 0 0 4.8 18.4" />
      <path d="M19.2 5.6a9 9 0 0 1 0 12.8" />
    </svg>
  );
});

export const ArrowIcon = forwardRef(function ArrowIcon(props, ref) {
  return (
    <svg ref={ref} {...strokeProps} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
});

export const CloseIcon = forwardRef(function CloseIcon(props, ref) {
  return (
    <svg ref={ref} {...strokeProps} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
});

export const CheckIcon = forwardRef(function CheckIcon(props, ref) {
  return (
    <svg ref={ref} {...strokeProps} {...props}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
});

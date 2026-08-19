import "./ui.css";

/** Small uppercase section label with a dot. `tone` is "dark" or "light". */
export default function Eyebrow({ children, tone = "dark" }) {
  return (
    <span className={`eyebrow ${tone}`}>
      <i />
      {children}
    </span>
  );
}

import clsx from "clsx";

export const Bullets = ({ items = [], className }) => (
  <ul className={clsx("space-y-3 leading-relaxed select-text", className)}>
    {items.map((text, i) => (
      <li key={i} className="flex gap-2.5">
        <span aria-hidden="true">•</span>
        <span className="min-w-0">{text.replace(/^\s*•\s*/, "")}</span>
      </li>
    ))}
  </ul>
);

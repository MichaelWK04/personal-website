import type { CSSProperties } from "react";
import type { SectionProps } from "../../../types/Section";

export default function Section({
  id,
  className = "",
  accent = "mauve",
  surface = false,
  children,
}: SectionProps) {
  const style = { "--section-accent": `var(--${accent})` } as CSSProperties;

  return (
    <section
      id={id}
      style={style}
      className={`min-h-svh not-first:border-(--section-accent) not-first:border-t-4 py-16 px-8 ${
        surface ? "bg-surface" : "bg-background"
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

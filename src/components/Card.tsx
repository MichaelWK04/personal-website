import type { ReactNode } from "react";
import { Link } from "react-router";

type CardProps = { to: string; className?: string; children: ReactNode };

/** A clickable list card that highlights in its section's accent colour. */
export default function Card({ to, className = "", children }: CardProps) {
  return (
    <Link
      to={to}
      className={`group my-2 flex justify-between gap-6 border-l-4 border-border p-4
      transition-colors hover:border-(--section-accent) hover:bg-text/5
      focus-visible:border-(--section-accent) focus-visible:bg-text/5 focus-visible:outline-none
      ${className}`}
    >
      {children}
    </Link>
  );
}

/** Card heading that turns the section's accent colour on hover. */
export function CardTitle({ children }: { children: ReactNode }) {
  return (
    <h3
      className="transition-colors group-hover:text-(--section-accent)
      group-focus-visible:text-(--section-accent)"
    >
      {children}
    </h3>
  );
}

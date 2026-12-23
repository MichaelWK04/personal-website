import type { Project } from "./types/Projects";

const formatMonth = (date: Date) =>
  date.toLocaleDateString("en-US", { month: "long", year: "numeric" });

/** "November 2026", "September 2026 – November 2026" or "December 2026 – Present" */
export function formatDateRange({ start, end }: Pick<Project, "start" | "end">) {
  if (end === "present") return `${formatMonth(start)} – Present`;
  if (!end || end.getTime() === start.getTime()) return formatMonth(start);
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

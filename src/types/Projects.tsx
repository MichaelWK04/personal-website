import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";

export type Project = {
  id: string;
  title: string;
  start: Date;
  /** Left out when the project took a month or less. */
  end?: Date | "present";
  description: string;
  image?: string;
  github?: string;
  Body: ComponentType<{ components?: MDXComponents }>;
};

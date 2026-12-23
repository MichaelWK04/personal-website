import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";

export type Project = {
  id: string;
  title: string;
  date: Date;
  description: string;
  image?: string;
  github?: string;
  Body: ComponentType<{ components?: MDXComponents }>;
};

import type { ComponentType } from "react";

import type { MDXComponents } from "mdx/types";

export type ContentFile = {
  frontmatter?: Record<string, unknown>;
  default: ComponentType<{ components?: MDXComponents }>;
};

/** "./a/my-post.md" → "my-post"; "./a/my-post/index.md" → "my-post" */
function idFromPath(path: string) {
  const parts = path.split("/");
  const file = parts.pop()!;
  return file === "index.md" ? parts.pop()! : file.replace(/\.md$/, "");
}

export function parseContent(files: Record<string, ContentFile>) {
  return Object.entries(files)
    .map(([path, { frontmatter = {}, default: Body }]) => {
      path = path.replace(/^\.\//, "src/");
      const text = (key: string) => {
        const value = frontmatter[key];
        if (typeof value !== "string" || !value) {
          throw new Error(`${path}: "${key}" is missing or isn't text`);
        }
        return value;
      };

      const monthYear = (key: string) => {
        const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(text(key));
        if (!match) {
          throw new Error(`${path}: "${key}" must be YYYY-MM, like 2026-11`);
        }
        return new Date(Number(match[1]), Number(match[2]) - 1);
      };

      const url = (key: string) => {
        const value = text(key);
        if (!URL.canParse(value) || !/^https?:$/.test(new URL(value).protocol)) {
          throw new Error(`${path}: "${key}" must be a full URL, like https://github.com/you/repo`);
        }
        return value;
      };

      return {
        id: idFromPath(path),
        path,
        title: text("title"),
        date: monthYear("date"),
        description: text("description"),
        image: frontmatter.image === undefined ? undefined : text("image"),
        github: frontmatter.github === undefined ? undefined : url("github"),
        Body,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

import { parseContent, type ContentFile } from "./parseContent";
import type { Project } from "./types/Projects";

// Each project is a folder: src/assets/projects/<id>/index.md, plus its images.
const files = import.meta.glob<ContentFile>("./assets/projects/*/index.md", { eager: true });
const images = import.meta.glob<string>(
  "./assets/projects/*/*.{png,jpg,jpeg,gif,webp,avif,svg}",
  { eager: true, query: "?url", import: "default" },
);

/** Finds the cover image named in a project's frontmatter, next to its index.md. */
function getImage(markdownPath: string, name: string) {
  const imagePath = markdownPath.replace(/index\.md$/, name);
  const url = images[imagePath.replace(/^src\//, "./")];
  if (!url) throw new Error(`${markdownPath}: image not found: ${imagePath}`);
  return url;
}

export const projects: Project[] = parseContent(files).map(({ path, ...project }) => ({
  ...project,
  image: project.image && getImage(path, project.image),
}));

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

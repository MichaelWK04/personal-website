import { parseContent, type ContentFile } from "./parseContent";
import type { Project } from "./types/Projects";

const files = import.meta.glob<ContentFile>("./assets/projects/*.md", { eager: true });
const images = import.meta.glob<string>("./assets/projects/images/*", {
  eager: true,
  query: "?url",
  import: "default",
});

function getImage(name: string) {
  const url = images[`./assets/projects/images/${name}`];
  if (!url) throw new Error(`Image not found: src/assets/projects/images/${name}`);
  return url;
}

export const projects: Project[] = parseContent(files).map((project) => ({
  ...project,
  image: project.image && getImage(project.image),
}));

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

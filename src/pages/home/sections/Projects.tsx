import CardList from "../../../components/CardList";
import { GITHUB_URL, PROJECTS_SHOWN } from "../../../constants";
import { projects } from "../../../projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <>
      <h2>Projects</h2>
      <CardList
        items={projects}
        initialCount={PROJECTS_SHOWN}
        getKey={(project) => project.id}
        renderItem={(project) => <ProjectCard {...project} />}
      />
      <p className="mt-2 text-sm text-muted block text-center">View all projects on <a className="transition-colors hover:text-(--section-accent) underline"href={GITHUB_URL}>GitHub</a></p>
    </>
  );
}

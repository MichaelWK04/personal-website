import type { MDXComponents } from "mdx/types";
import { FaGithub } from "react-icons/fa6";
import { Link, useParams } from "react-router";
import { getProject } from "../../projects";
import Section from "../home/components/Section";
import NotFound from "../not-found";

/** Images in the markdown body load only when scrolled near. */
const components: MDXComponents = {
  img: (props) => <img loading="lazy" decoding="async" {...props} />,
};

export default function ProjectPage() {
  const { id = "" } = useParams();
  const project = getProject(id);
  if (!project) return <NotFound />;

  const { title, date, description, image, github, Body } = project;

  return (
    <Section id="project" accent="blue">
      <title>{`${title} | Michael Walker`}</title>
      <Link
        to="/#projects"
        className="text-muted transition-colors hover:text-(--section-accent)"
      >
        ← Back to projects
      </Link>

      <header className="mt-8">
        <h1>{title}</h1>
        <p className="mt-2 text-muted">
          {date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <p className="mt-4 text-lg">{description}</p>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 border-2 border-(--section-accent) px-4 py-2
            text-(--section-accent) transition-colors hover:bg-(--section-accent) hover:text-background"
          >
            <FaGithub /> View on GitHub
          </a>
        )}
      </header>

      {image && <img src={image} alt="" className="mt-8 aspect-3/2 w-full object-cover" />}

      <article className="prose mt-8 max-w-none">
        <Body components={components} />
      </article>
    </Section>
  );
}

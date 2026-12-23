import Card, { CardTitle } from "../../../components/Card";
import type { Project } from "../../../types/Projects";

export default function ProjectCard({ id, title, date, description, image }: Project) {
  return (
    <Card to={`/projects/${id}`} className="flex-col sm:flex-row">
      <div className="min-w-0">
        <CardTitle>{title}</CardTitle>
        <p className="text-muted">
          {date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <p className="mt-4">{description}</p>
      </div>
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="order-first h-auto max-h-80 w-full self-start object-contain
          sm:order-last sm:w-3xs sm:shrink-0"
        />
      )}
    </Card>
  );
}

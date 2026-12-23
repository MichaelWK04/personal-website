import Card, { CardTitle } from "../../../components/Card";
import { formatDateRange } from "../../../formatDateRange";
import type { Project } from "../../../types/Projects";

export default function ProjectCard({ id, title, start, end, description, image }: Project) {
  return (
    <Card to={`/projects/${id}`} className="flex-col sm:flex-row">
      <div className="min-w-0">
        <CardTitle>{title}</CardTitle>
        <p className="text-muted">
          {formatDateRange({ start, end })}
        </p>
        <p className="mt-4">{description}</p>
      </div>
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="order-first max-h-80 max-w-full self-start
          sm:order-last sm:max-w-3xs sm:shrink-0"
        />
      )}
    </Card>
  );
}

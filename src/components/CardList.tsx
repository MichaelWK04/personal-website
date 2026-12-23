import { useState, type ReactNode } from "react";

type CardListProps<T> = {
  items: T[];
  initialCount: number;
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
};

export default function CardList<T>({
  items,
  initialCount,
  getKey,
  renderItem,
}: CardListProps<T>) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = items.length > initialCount;
  const visible = expanded ? items : items.slice(0, initialCount);

  return (
    <>
      <ul className="mt-8">
        {visible.map((item) => (
          <li key={getKey(item)}>{renderItem(item)}</li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mx-auto mt-10 block cursor-pointer border-2 border-(--section-accent) px-4 py-2
          text-(--section-accent) transition-colors hover:bg-(--section-accent) hover:text-background"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GalleryFilter = "all" | "events" | "spotlight" | "video";

export interface GalleryEntry {
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryFilter, "all">;
}

export function GalleryGrid({
  entries,
  filterLabels,
  closeLabel,
}: {
  entries: GalleryEntry[];
  filterLabels: Record<GalleryFilter, string>;
  closeLabel: string;
}) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selected, setSelected] = useState<GalleryEntry | null>(null);
  const filters: GalleryFilter[] = ["all", "events", "spotlight", "video"];
  const visibleEntries = filter === "all" ? entries : entries.filter((entry) => entry.category === filter);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  return (
    <>
      <div className="gallery-filters" role="group" aria-label={filterLabels.all}>
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            className={filter === item ? "filter-pill active" : "filter-pill"}
            key={item}
            onClick={() => setFilter(item)}
            type="button"
          >
            {filterLabels[item]}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {visibleEntries.map((entry) => (
          <figure className="gallery-item" key={entry.src}>
            <button className="gallery-open" onClick={() => setSelected(entry)} type="button" aria-label={entry.caption || entry.alt}>
              <Image src={entry.src} alt={entry.alt} width={900} height={650} unoptimized />
            </button>
            <figcaption>{entry.caption}</figcaption>
          </figure>
        ))}
      </div>
      {selected ? (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selected.alt} tabIndex={-1}>
          <button className="lightbox-close" onClick={() => setSelected(null)} type="button">{closeLabel}<span aria-hidden="true">×</span></button>
          <div className="lightbox-content">
            <p className="eyebrow">{filterLabels.all} / 01</p>
            <Image src={selected.src} alt={selected.alt} width={1200} height={900} unoptimized />
            <p>{selected.caption}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}

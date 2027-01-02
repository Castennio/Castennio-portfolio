"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { guidesContent } from "@/lib/content/landing";
import type { Guide } from "@/lib/guides";

export function GuidesFilter({ guides }: { guides: Guide[] }) {
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => [...new Set(guides.map((g) => g.category).filter(Boolean))] as string[],
    [guides]
  );

  const filtered = useMemo(() => {
    if (!category) return guides;
    return guides.filter((g) => g.category === category);
  }, [guides, category]);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-3">
        <button
          onClick={() => setCategory(null)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            category === null
              ? "bg-brand text-brand-foreground"
              : "bg-white dark:bg-[#1E1E1E] text-muted-foreground hover:text-foreground border border-border"
          }`}
        >
          Todas
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(category === cat ? null : cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              category === cat
                ? "bg-brand text-brand-foreground"
                : "bg-white dark:bg-[#1E1E1E] text-muted-foreground hover:text-foreground border border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          No hay guías en esta categoría.
        </p>
      ) : (
        <div className="mt-8 md:mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((guide) => (
            <Link
              key={guide.id}
              href={`/guias/${guide.slug}`}
              className="bg-white dark:bg-[#1E1E1E] rounded-[40px] p-8 md:p-10 flex flex-col text-[#3B3B3B] dark:text-[#CFCFCF] hover:shadow-md transition-shadow"
            >
              <p className="text-lg font-bold">
                {[guide.category, `${guide.readingTime} min de lectura`]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold leading-tight text-black dark:text-white">
                {guide.title}
              </h2>
              <p className="mt-4 leading-relaxed">{guide.excerpt}</p>
              <span className="self-start mt-auto pt-6 text-body font-semibold border-b-[3px] border-brand pb-1 text-black dark:text-white">
                {guidesContent.cta}
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

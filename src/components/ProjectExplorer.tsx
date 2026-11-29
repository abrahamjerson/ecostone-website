"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category, Status } from "@/data/projects";
import ProjectCard, { type CardProject } from "./ProjectCard";

// Ongoing/Completed switch + category filter chips + the project grid.
export default function ProjectExplorer({
  status,
  projects,
  counts,
}: {
  status: Status;
  projects: CardProject[];
  counts: Record<Status, number>;
}) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const present = Array.from(new Set(projects.map((p) => p.category)));
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex w-full rounded-full border border-line bg-mist p-1 sm:w-auto" role="tablist" aria-label="Project status">
          {(["ongoing", "completed"] as const).map((s) => (
            <Link
              key={s}
              href={`/projects/${s}/`}
              role="tab"
              aria-selected={status === s}
              className={`flex-1 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-colors sm:flex-none ${
                status === s ? "bg-white text-ink shadow-sm" : "text-slate hover:text-ink"
              }`}
            >
              {s === "ongoing" ? "Ongoing" : "Completed"}{" "}
              <span className={status === s ? "text-brand" : "text-slate/70"}>({counts[s]})</span>
            </Link>
          ))}
        </div>

        {present.length > 1 && (
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filter by category">
            {(["All", ...present] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === c
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-slate hover:border-ink/30 hover:text-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} priority={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}

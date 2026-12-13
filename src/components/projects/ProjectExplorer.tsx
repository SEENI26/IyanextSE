"use client";

import { useMemo, useState } from "react";
import { ProjectGrid } from "@/components/projects/ProjectCard";
import type { Engagement, Project } from "@/content/projects";

/** Filter by type of work. Plain client state: no URL params, so the page stays fully static. */
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const types = useMemo(() => Array.from(new Set(projects.map((p) => p.engagement))), [projects]);
  const [active, setActive] = useState<Engagement | "All">("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.engagement === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by type of work" className="flex flex-wrap gap-2">
        {(["All", ...types] as const).map((t) => {
          const count = t === "All" ? projects.length : projects.filter((p) => p.engagement === t).length;
          const on = active === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(t)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[0.88rem] font-medium transition-colors ${
                on ? "border-teal bg-teal text-ink-900" : "border-line text-paper hover:border-teal/60"
              }`}
            >
              {t}
              <span className={`text-[0.78rem] ${on ? "text-ink-900/70" : "text-fog"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-10">
        <ProjectGrid items={shown} headingLevel={2} />
      </div>
    </>
  );
}

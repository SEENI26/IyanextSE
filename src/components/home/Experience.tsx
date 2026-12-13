import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/home";

/** Renders nothing until verified experience entries are added in content/home.ts. */
export function Experience() {
  if (experience.length === 0) return null;
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <div className="container-site">
        <SectionHeading id="experience-title" kicker="Experience" title="Where I've worked" />
        <ol className="mt-12 border-l border-line">
          {experience.map((e) => (
            <li key={`${e.organisation}-${e.start}`} className="relative pb-10 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-teal" />
              <p className="text-[0.85rem] text-fog">
                {e.start} to {e.end ?? "present"}
              </p>
              <h3 className="mt-1 text-[1.25rem] font-semibold">
                {e.role}, <span className="text-teal">{e.organisation}</span>
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed">{e.summary}</p>
              {e.highlights && (
                <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-teal">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

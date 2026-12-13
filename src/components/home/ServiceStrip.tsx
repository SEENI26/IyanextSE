import Link from "next/link";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceStrip } from "@/content/home";


/** gap-px over a line-coloured background gives clean dividers at every breakpoint. */
export function ServiceStrip() {
  return (
    <nav aria-label="Services overview">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line/70 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5">
        {serviceStrip.map((s, i) => (
          <li key={s.label} className={`bg-ink-800/80 ${i === serviceStrip.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
            <Link
              href={`/services#${s.icon}`}
              className="group flex h-full items-center gap-3 px-5 py-5 text-[0.92rem] font-medium text-paper transition-colors hover:bg-ink-700 lg:justify-center"
            >
              <ServiceIcon name={s.icon} className="h-6 w-6 shrink-0 text-teal transition-transform duration-200 group-hover:-translate-y-0.5" />
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

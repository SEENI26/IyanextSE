import Link from "next/link";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceStrip } from "@/content/home";

/** Bottom row of the dark hero: one quick link per service. */
export function ServiceStrip() {
  return (
    <nav aria-label="Services overview" className="relative border-t border-white/[0.07] bg-white/[0.015]">
      <ul className="container-site grid grid-cols-2 py-3 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/[0.07]">
        {serviceStrip.map((s, i) => (
          <li key={s.label} className={i === serviceStrip.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
            <Link
              href={`/services#${s.icon}`}
              className="group flex h-full items-center gap-3 rounded-control px-2 py-3.5 text-[0.84rem] font-semibold text-mist transition-colors hover:text-paper sm:text-[0.9rem] lg:justify-center"
            >
              <ServiceIcon name={s.icon} className="h-6 w-6 shrink-0 text-teal transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-hover:scale-110" />
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

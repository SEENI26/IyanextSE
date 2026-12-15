import Link from "next/link";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceStrip } from "@/content/home";


export function ServiceStrip() {
  return (
    <nav aria-label="Services overview" className="bg-[#051c37]">
      <ul className="container-site grid grid-cols-2 py-5 lg:divide-x lg:divide-white/15 sm:grid-cols-3 lg:grid-cols-5">
        {serviceStrip.map((s, i) => (
          <li key={s.label} className={`${i === serviceStrip.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
            <Link
              href={`/services#${s.icon}`}
              className="group flex h-full items-center gap-2 sm:gap-3 px-2 py-3 text-[0.8rem] sm:text-[0.92rem] font-medium text-white transition-colors hover:bg-white/10 lg:justify-center"
            >
              <ServiceIcon name={s.icon} className="h-7 w-7 shrink-0 text-[#63e7df] transition-transform duration-200 group-hover:-translate-y-0.5" />
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  const links = [
    { href: "/projects", label: "See selected work" },
    { href: "/services", label: "Browse services" },
    { href: "/blog", label: "Read the articles" },
  ];
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,black,transparent)]" />
      <div className="container-site flex min-h-[70vh] flex-col items-start justify-center py-20">
        <p className="font-display text-[5rem] leading-none font-semibold text-teal sm:text-[7rem]">404</p>
        <h1 className="mt-4 text-[2rem] font-semibold sm:text-[2.6rem]">This page doesn&rsquo;t exist</h1>
        <p className="mt-3 max-w-lg text-[1.08rem] leading-relaxed">
          The link may be old or mistyped. Head back to the homepage, or pick up from one of these:
        </p>
        <ul className="mt-6 space-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex items-center gap-2 font-medium text-teal hover:text-paper">
                {l.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" className="mt-10">
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
  );
}

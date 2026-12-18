import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({
  title = "Have a project in mind?",
  body = "Share your project goals. You'll get a clear reply about scope, approach and next steps.",
  action = "Start a project",
  href = "/contact",
}: {
  title?: string;
  body?: string;
  action?: string;
  href?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-24">
      <div className="container-site">
        <div className="theme-dark relative isolate overflow-hidden rounded-panel border border-line px-6 py-14 sm:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(50%_90%_at_100%_100%,rgb(175_35_222/0.22),transparent_70%),radial-gradient(45%_80%_at_85%_0%,rgb(46_230_201/0.16),transparent_70%),radial-gradient(40%_70%_at_0%_100%,rgb(47_67_183/0.22),transparent_70%)]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_90%_at_80%_50%,black,transparent)]" />
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative local SVG mark */}
          <img src="/icon.svg" alt="" aria-hidden="true" width={480} height={480} className="pointer-events-none absolute -right-10 -bottom-16 -z-10 hidden w-72 opacity-25 md:block" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 id="cta-title" className="text-[2rem] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[2.6rem]">
                {title}
              </h2>
              <p className="mt-3 text-[1.05rem] leading-relaxed">{body}</p>
            </div>
            <ButtonLink href={href} variant="accent" size="lg" className="shrink-0">
              {action}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

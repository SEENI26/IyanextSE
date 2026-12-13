import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** Closing call to action used at the foot of inner pages. */
export function CtaBand({
  title = "Have a project in mind?",
  body = "Tell me what you're planning. You'll get a clear reply about scope, approach and next steps.",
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
        <div className="relative overflow-hidden rounded-panel border border-teal/30 bg-ink-700/60 px-6 py-12 sm:px-12 md:py-14">
          <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-30" />
          <div aria-hidden="true" className="absolute -right-6 -bottom-16 h-72 w-28 skew-x-[-28deg] bg-gradient-to-t from-teal/35 to-transparent" />
          <div aria-hidden="true" className="absolute right-28 -bottom-16 h-56 w-8 skew-x-[-28deg] bg-gradient-to-t from-green/35 to-transparent" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 id="cta-title" className="text-[1.9rem] leading-tight font-semibold sm:text-[2.3rem]">
                {title}
              </h2>
              <p className="mt-3 text-[1.05rem] leading-relaxed">{body}</p>
            </div>
            <ButtonLink href={href} size="lg" className="shrink-0">
              {action}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

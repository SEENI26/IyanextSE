import { PageHeader } from "@/components/shared/PageHeader";
import { Prose } from "@/components/blog/Prose";
import { formatDate } from "@/lib/blog";

export function LegalPage({ title, path, body, updated }: { title: string; path: string; body: string; updated: string }) {
  return (
    <>
      <PageHeader crumbs={[{ label: title, href: path }]} kicker="Legal" title={title}>
        <p className="mt-6 text-[0.9rem] text-fog">
          Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </PageHeader>
      <div className="container-site py-14 md:py-20">
        <div className="max-w-[46rem]">
          <Prose markdown={body} />
        </div>
      </div>
    </>
  );
}

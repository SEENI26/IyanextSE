import { LegalPage } from "@/components/shared/LegalPage";
import { LEGAL_UPDATED, termsOfUse } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms for using the IYANEXT website.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" path="/terms" body={termsOfUse} updated={LEGAL_UPDATED} />;
}

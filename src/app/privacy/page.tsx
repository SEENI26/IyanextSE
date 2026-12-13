import { LegalPage } from "@/components/shared/LegalPage";
import { LEGAL_UPDATED, privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How IYANEXT collects, uses and protects personal information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" body={privacyPolicy} updated={LEGAL_UPDATED} />;
}

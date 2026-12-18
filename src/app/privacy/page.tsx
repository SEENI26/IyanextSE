import { LegalPage } from "@/components/shared/LegalPage";
import { LEGAL_UPDATED, privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How IYANEXT collects, uses and protects the details you send through the contact form, how long they are kept, and the rights you have over them.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" body={privacyPolicy} updated={LEGAL_UPDATED} />;
}

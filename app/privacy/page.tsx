import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy | TAQNEX",
  description: privacyPolicy.summary,
};

export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsOfUse } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of use | TAQNEX",
  description: termsOfUse.summary,
};

export default function Page() {
  return <LegalPage doc={termsOfUse} />;
}

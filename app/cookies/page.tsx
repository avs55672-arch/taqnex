import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { cookiePolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie policy | TAQNEX",
  description: cookiePolicy.summary,
};

export default function Page() {
  return <LegalPage doc={cookiePolicy} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found | TAQNEX",
};

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-glow-hero px-6 text-center">
      <div className="flex flex-col items-center">
        <Logo />
        <p className="mt-16 font-display text-[7rem] leading-none font-medium tracking-[-0.06em] text-brand md:text-[10rem]">404</p>
        <h1 className="mt-4 text-2xl font-medium tracking-[-0.03em] md:text-3xl">This page does not exist.</h1>
        <p className="mt-3 max-w-[36ch] text-ink-2">The link may be old or mistyped. Everything about TAQNEX is on the home page.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to the home page
          <ArrowRight />
        </Link>
      </div>
    </main>
  );
}

import { CaseViewerProvider } from "@/components/case-viewer";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Creative } from "@/components/sections/creative";
import { Hero } from "@/components/sections/hero";
import { ReelsSection } from "@/components/sections/reels-section";
import { Services } from "@/components/sections/services";
import { TrustStats } from "@/components/sections/trust-stats";
import { Work } from "@/components/sections/work";

export default function Home() {
  return (
    <CaseViewerProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStats />
        <Work />
        <Creative />
        <ReelsSection />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </CaseViewerProvider>
  );
}

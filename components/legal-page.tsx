import Link from "next/link";
import type { LegalDocument, LegalSection } from "@/lib/legal";
import { legalLinks } from "@/lib/site";
import { Footer } from "./footer";
import { Header } from "./header";

function sectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function Paragraphs({ body }: { body?: string[] }) {
  if (!body) {
    return null;
  }

  return body.map((paragraph) => (
    <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-ink-2">
      {paragraph}
    </p>
  ));
}

function Bullets({ list }: { list?: string[] }) {
  if (!list) {
    return null;
  }

  return (
    <ul className="mt-3 flex flex-col gap-2">
      {list.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-brand" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionBody({ section }: { section: LegalSection }) {
  return (
    <>
      <Paragraphs body={section.body} />
      <Bullets list={section.list} />
    </>
  );
}

function OtherPages({ current }: { current: string }) {
  const others = legalLinks.filter((link) => link.href !== `/${current}`);

  return (
    <div className="mt-10 border-t border-line pt-6">
      <p className="eyebrow">Also read</p>
      <ul className="mt-4 flex flex-col gap-2">
        {others.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-[15px] font-medium text-ink hover:text-brand">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <Header />
      <main id="main">
        <section className="px-3 pt-3">
          <div className="relative overflow-hidden rounded-[28px] bg-glow-hero ring-1 ring-line md:rounded-[36px]">
            <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
            <div className="container-x relative pt-32 pb-14 md:pt-40 md:pb-20">
              <p className="eyebrow">Last updated {doc.updated}</p>
              <h1 className="t-section mt-5">{doc.title}</h1>
              <p className="t-lede mt-5 max-w-[52ch]">{doc.summary}</p>
            </div>
          </div>
        </section>

        <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="eyebrow">On this page</p>
              <ol className="mt-4 flex flex-col gap-2.5">
                {doc.sections.map((section) => (
                  <li key={section.heading}>
                    <a href={`#${sectionId(section.heading)}`} className="text-sm text-ink-2 hover:text-brand">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
              <OtherPages current={doc.slug} />
            </nav>
          </aside>

          <article className="max-w-[720px]">
            {doc.sections.map((section, index) => (
              <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-28 border-b border-line py-8 first:pt-0 last:border-b-0">
                <h2 className="flex items-baseline gap-4 font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">
                  <span className="text-xs font-medium text-brand tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                <SectionBody section={section} />
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

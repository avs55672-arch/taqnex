import Link from "next/link";
import { footerLinks, legalLinks, site } from "@/lib/site";
import { Logo } from "./logo";
import { ArrowUpRight, FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon } from "./ui/icons";

const socials = [
  { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", Icon: WhatsAppIcon },
  { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon },
];

export function Footer() {
  return (
    <footer className="px-3 pt-16 pb-3 md:pt-20">
      <div className="container-x grid gap-12 pb-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-ink-2">
            Social media marketing agency. Strategy, content, page management and paid ads under one roof.
          </p>
          <Link href="/#contact" className="btn-primary mt-6">
            Book a free strategy call
          </Link>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <h2 className="text-xs font-medium tracking-[0.16em] text-ink-3 uppercase">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-ink-2 transition-colors hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-xs font-medium tracking-[0.16em] text-ink-3 uppercase">Follow and contact</h2>
          <ul className="mt-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 border-b border-line py-3 text-sm text-ink-2 transition-colors hover:text-ink">
                  <Icon className="size-4" />
                  <span className="flex-1">{label}</span>
                  <ArrowUpRight className="size-4 text-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-3">
            {site.phone} · {site.office}
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] bg-brand-soft md:rounded-[36px]">
        <p aria-hidden className="relative pt-20 font-serif font-semibold italic tracking-[-0.04em] text-center text-[24vw] leading-[0.95] text-white select-none md:pt-16 lg:text-[16rem]">
          Taqnex
        </p>
        <div className="relative flex flex-col items-center justify-between gap-3 px-6 py-5 text-xs font-medium text-white md:flex-row">
          <span>© {site.year} TAQNEX. All rights reserved.</span>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
          <a href="#top" className="hover:underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

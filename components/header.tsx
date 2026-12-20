"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./logo";
import { ArrowRight, Close } from "./ui/icons";

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return <Close />;
  }

  return (
    <span className="flex w-4 flex-col gap-[5px]">
      <span className="h-[1.5px] bg-white" />
      <span className="h-[1.5px] bg-white" />
    </span>
  );
}

function NavLink({ href, label, section }: { href: string; label: string; section: string }) {
  const active = section !== "" && href.endsWith(section);
  const tone = active ? "text-ink" : "text-ink-2 hover:text-ink";
  const dot = active ? "scale-100 opacity-100" : "scale-0 opacity-0";
  const current = active ? "location" : undefined;

  return (
    <Link href={href} aria-current={current} className={`relative text-sm transition-colors ${tone}`}>
      {label}
      <span className={`absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand transition-all duration-300 ${dot}`} />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [section, setSection] = useState("");

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      setScrolled(y > 24);

      if (Math.abs(delta) < 6) {
        return;
      }

      setHidden(delta > 0 && y > 400);
      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("main section[id]");

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    targets.forEach((target) => spy.observe(target));

    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const shell = scrolled
    ? "bg-white/90 shadow-[0_8px_30px_-12px_rgb(18_18_18/0.18)] border-line"
    : "bg-white/70 border-line";

  const position = hidden && !open ? "-translate-y-[140%]" : "translate-y-0";
  const menuLabel = open ? "Close menu" : "Open menu";
  const menuState = open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0";

  return (
    <header className={`fixed inset-x-0 top-3 z-50 px-3 transition-transform duration-500 ease-[var(--ease-out-soft)] md:top-5 ${position}`}>
      <div
        className={`mx-auto flex max-w-[1160px] items-center justify-between rounded-full border py-2 pr-2 pl-5 backdrop-blur-xl transition-all duration-500 ${shell}`}
      >
        <Link href="/#top" aria-label="TAQNEX home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} section={section} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contact" className="btn-dark hidden sm:inline-flex">
            Get in touch
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full bg-ink text-white md:hidden"
            aria-label={menuLabel}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-[1160px] origin-top overflow-hidden rounded-3xl border border-line bg-white shadow-xl transition-all duration-400 md:hidden ${menuState}`}
      >
        <nav aria-label="Mobile" className="flex flex-col p-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg tracking-tight hover:bg-surface"
            >
              {link.label}
              <ArrowRight className="size-4 text-ink-3" />
            </a>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Book a free strategy call
          </Link>
          <p className="px-4 pt-4 pb-2 text-sm text-ink-3">
            <a href={site.phoneHref}>{site.phone}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </nav>
      </div>
    </header>
  );
}

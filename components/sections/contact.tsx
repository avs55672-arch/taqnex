import { site } from "@/lib/site";
import { ArrowUpRight, InstagramIcon, MailIcon, PinIcon, WhatsAppIcon } from "../ui/icons";
import { SectionMeta } from "../ui/section-head";
import { ContactForm } from "./contact-form";

type Channel = { href: string; label: string; value: string; Icon: typeof MailIcon; external: boolean };

function ChannelRow({ href, label, value, Icon, external }: Channel) {
  const target = external ? "_blank" : undefined;
  const rel = external ? "noopener noreferrer" : undefined;

  return (
    <li>
      <a href={href} target={target} rel={rel} className="group flex items-center gap-4 border-t border-white/10 py-5">
        <span className="grid size-11 place-items-center rounded-full bg-white/[0.06] text-white transition-colors group-hover:bg-brand">
          <Icon className="size-5" />
        </span>
        <span className="flex-1">
          <span className="block text-xs text-white/50">{label}</span>
          <span className="text-[17px] font-medium">{value}</span>
        </span>
        <ArrowUpRight className="size-5 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      </a>
    </li>
  );
}

export function Contact() {
  const channels: Channel[] = [
    { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", value: site.phone, Icon: WhatsAppIcon, external: true },
    { href: `mailto:${site.email}`, label: "Email", value: site.email, Icon: MailIcon, external: false },
    { href: site.instagram, label: "Instagram", value: "@taqnex", Icon: InstagramIcon, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pt-16 md:pt-24">
      <div className="overflow-hidden rounded-[28px] bg-ink text-white md:rounded-[36px]">
        <div className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="reveal flex flex-col">
            <SectionMeta index="06" label="Contact" tone="dark" />
            <h2 id="contact-title" className="t-section mt-10 max-w-[13ch]">
              Let&apos;s plan your <span className="accent">next stage of growth.</span>
            </h2>
            <p className="t-lede mt-5 max-w-[40ch] text-white/65">
              Book a free strategy call. We will look at your current accounts and share what we would do first.
            </p>

            <ul className="mt-auto pt-12">
              {channels.map((channel) => (
                <ChannelRow key={channel.label} {...channel} />
              ))}
              <li className="flex items-center gap-4 border-y border-white/10 py-5">
                <span className="grid size-11 place-items-center rounded-full bg-white/[0.06]">
                  <PinIcon className="size-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/50">Office</span>
                  <span className="text-[17px] font-medium">{site.office}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="reveal self-start rounded-[24px] bg-white p-5 text-ink md:p-8">
            <h3 className="font-display text-2xl font-medium tracking-[-0.03em]">Tell us about your brand</h3>
            <p className="mt-2 mb-7 text-sm text-ink-3">Takes under a minute. Your message opens in WhatsApp, ready to send.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

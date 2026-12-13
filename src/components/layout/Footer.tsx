import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MessageCircle } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/brand/Logo";
import { services } from "@/content/home";
import { navigation, site } from "@/content/site";

/** Year is computed in a cached scope so the footer stays prerenderable; refreshed daily. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const c = site.contact;
  const social = [
    c.linkedin && { label: "LinkedIn", href: c.linkedin, Icon: LinkedinIcon },
    c.instagram && { label: "Instagram", href: c.instagram, Icon: InstagramIcon },
    c.whatsapp && { label: "WhatsApp", href: `https://wa.me/${c.whatsapp}`, Icon: MessageCircle },
    c.email && { label: "Email", href: `mailto:${c.email}`, Icon: Mail },
  ].filter(Boolean) as { label: string; href: string; Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }> }[];

  return (
    <footer className="border-t border-line bg-ink-900">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo withTagline />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed">
            The independent practice of {site.founder}. Websites, software, automation and digital growth for
            businesses in India and worldwide.
          </p>
          {social.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {social.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-mist transition-colors hover:border-teal/60 hover:text-teal"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-[0.85rem] font-semibold tracking-normal text-paper">Navigate</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {navigation.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-teal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-[0.85rem] font-semibold tracking-normal text-paper">Services</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-teal">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[0.85rem] font-semibold tracking-normal text-paper">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="hover:text-teal">
                  {c.email}
                </a>
              </li>
            )}
            {c.location && <li>{c.location}</li>}
            <li>
              <Link href="/contact" className="hover:text-teal">
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-3 py-6 text-[0.84rem] text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {site.name}. {site.tagline}
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-teal">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-teal">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

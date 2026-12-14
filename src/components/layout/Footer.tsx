import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import styles from "./Footer.module.css";
import { Logo } from "@/components/brand/Logo";
import { services } from "@/content/home";
import { navigation, site } from "@/content/site";

/** Year is computed in a cached scope so the footer stays prerenderable; refreshed daily. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterWave() {
  return (
    <svg className={styles.wave} viewBox="0 0 1440 110" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="footer-current">
          <stop stopColor="#00bda7" />
          <stop offset=".55" stopColor="#0088cb" />
          <stop offset="1" stopColor="#3253cf" />
        </linearGradient>
      </defs>
      <g stroke="url(#footer-current)" strokeWidth=".8">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M-10 ${24+i*3} C240 ${180-i*6} 385 ${-62+i*7} 694 ${62+i}
            S1140 ${152-i*9} 1450 ${14+i*3}`} />
        ))}
      </g>
    </svg>
  );
}

export function Footer() {
  const c = site.contact;
  const social = [
    c.linkedin && { label: "LinkedIn", href: c.linkedin, Icon: LinkedinIcon },
    c.instagram && { label: "Instagram", href: c.instagram, Icon: InstagramIcon },
    c.whatsapp && { label: "WhatsApp", href: `https://wa.me/${c.whatsapp}`, Icon: MessageCircle },
  ].filter(Boolean) as { label: string; href: string; Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }> }[];

  return (
    <footer className={styles.footer} data-spotlight>
      <div className="container-site">
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Logo />
            <p>{site.description}</p>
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

          <nav aria-label="Footer" className={styles.links}>
            <h2>Explore</h2>
            <ul>
              {navigation.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className={styles.links}>
            <h2>Services</h2>
            <ul>
              {services.map(({ id, title }) => (
                <li key={id}><Link href={`/services#${id}`}>{title}</Link></li>
              ))}
            </ul>
          </nav>

          <div className={styles.contact}>
            <h2>Let&rsquo;s <em>talk.</em></h2>
            <Link href="/contact#cf-fullName" className={styles.cta}>
              Start a project <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            <div className="grid gap-1 text-[0.94rem] font-medium text-paper">
              <a className="flex items-center gap-2 py-2 hover:text-teal" href={`mailto:${c.email}`}>
                <Mail size={17} aria-hidden="true" className="text-teal" />{c.email}
              </a>
              <a className="flex items-center gap-2 py-2 hover:text-teal" href={`tel:${c.phone.replaceAll(" ", "")}`}>
                <Phone size={17} aria-hidden="true" className="text-teal" />{c.phone}
              </a>
            </div>
            {c.location && <p>{c.location}</p>}
          </div>
        </div>
      </div>
      <FooterWave />
      <div className={styles.base}>
        <div className={`container-site ${styles.legal}`}>
          <p>&copy; <CopyrightYear /> {site.name}. {site.tagline}</p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <a href="#main" className={styles.top} aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

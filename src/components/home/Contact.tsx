import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/home/ContactForm";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { site } from "@/content/site";

function channels() {
  const c = site.contact;
  return [
    c.email && {
      label: "Email",
      value: c.email,
      href: `mailto:${c.email}`,
      Icon: Mail,
    },
    {
      label: "Phone",
      value: c.phone,
      href: `tel:${c.phone.replaceAll(" ", "")}`,
      Icon: Phone,
    },
    c.whatsapp && {
      label: "WhatsApp",
      value: `+${c.whatsapp}`,
      href: `https://wa.me/${c.whatsapp}`,
      Icon: MessageCircle,
    },
    c.linkedin && {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: c.linkedin,
      Icon: LinkedinIcon,
    },
    c.instagram && {
      label: "Instagram",
      value: "Follow on Instagram",
      href: c.instagram,
      Icon: InstagramIcon,
    },
  ].filter(Boolean) as {
    label: string;
    value: string;
    href: string;
    Icon: React.ComponentType<{
      className?: string;
      "aria-hidden"?: boolean | "true";
    }>;
  }[];
}

const nextSteps = [
  {
    title: "I read your enquiry",
    body: "Every message is read personally, not sorted by a bot.",
  },
  {
    title: "You get a reply by email",
    body: "With any questions needed to understand the project properly.",
  },
  {
    title: "A short discovery call",
    body: "To talk through goals, scope and timing, if the project is a fit.",
  },
  {
    title: "A written proposal",
    body: "Scope, approach, milestones and cost, before any work starts.",
  },
];

/**
 * Contact block. `section` (homepage) renders its own heading; `page` sits
 * under the /contact PageHeader (whose H1 carries id="contact-title") and
 * shows what happens after an enquiry instead.
 */
export function Contact({
  variant = "section",
}: {
  variant?: "section" | "page";
}) {
  const list = channels();
  const isPage = variant === "page";
  return (
    <section
      id={isPage ? undefined : "contact"}
      aria-labelledby="contact-title"
      className={`relative overflow-hidden ${isPage ? "py-14 md:py-20" : "py-20 md:py-28"}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_40%,black,transparent)]"
      />
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          {!isPage && (
            <>
              <p className="kicker">
                Contact
              </p>
              <h2
                id="contact-title"
                className="mt-4 text-[2.2rem] leading-[1.05] font-semibold sm:text-[2.8rem] lg:text-[3.2rem]"
              >
                Have an idea? Let&rsquo;s build something{" "}
                <span className="text-teal">meaningful.</span>
              </h2>
              <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed">
                Tell me about your project. Let&rsquo;s discuss how technology
                can help your business.
              </p>
            </>
          )}

          {isPage && (
            <>
              <h2 className="text-[1.5rem] font-semibold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((st, i) => (
                  <li key={st.title} className="flex gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-teal/60 font-display text-[0.85rem] font-semibold text-teal">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-display text-[1.08rem] font-semibold text-paper">
                        {st.title}
                      </p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed">
                        {st.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}

          {list.length > 0 ? (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {list.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4 py-4 transition-colors hover:text-paper"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-teal group-hover:border-teal/60">
                      <Icon
                        aria-hidden="true"
                        className="h-[1.1rem] w-[1.1rem]"
                      />
                    </span>
                    <span>
                      <span className="block text-[0.8rem] text-fog">
                        {label}
                      </span>
                      <span className="block font-medium text-paper">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 border-l-2 border-teal/60 pl-4 text-[0.95rem] leading-relaxed">
              The form is the quickest way to reach me. Share as much as you
              know; rough ideas are fine.
            </p>
          )}

          {site.contact.location && (
            <p className="mt-6 flex items-center gap-2 text-[0.9rem] text-fog">
              <MapPin aria-hidden="true" className="h-4 w-4 text-teal" />
              {site.contact.location}. Working with clients in India and
              worldwide.
            </p>
          )}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

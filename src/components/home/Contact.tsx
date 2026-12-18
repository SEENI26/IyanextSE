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
    title: "Project review",
    body: "I read your enquiry, your goals and the tools you already use.",
  },
  {
    title: "A reply by email",
    body: "With any questions I need answered before we talk.",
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
      className={`relative isolate overflow-hidden ${isPage ? "py-14 md:py-20" : "theme-dark py-24 md:py-32"}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_40%,black,transparent)]"
      />
      {!isPage && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(45%_60%_at_8%_20%,rgb(46_230_201/0.12),transparent_70%),radial-gradient(40%_60%_at_95%_90%,rgb(175_35_222/0.14),transparent_70%),radial-gradient(50%_50%_at_70%_10%,rgb(47_67_183/0.18),transparent_70%)]"
        />
      )}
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
                What would you like to{" "}
                <span className="text-glow-brand">build?</span>
              </h2>
              <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed">
                Describe the task you want to simplify or the product you want to launch.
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
              You can start with a rough idea. Include a deadline or budget if you have one.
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

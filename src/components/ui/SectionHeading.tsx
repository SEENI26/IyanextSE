import type { ReactNode } from "react";

/**
 * Section opener: a short teal rule + kicker, a headline, optional lede.
 * The kicker names the section for scanning; keep it to one or two words.
 */
export function SectionHeading({
  id,
  kicker,
  title,
  lede,
  action,
  align = "left",
}: {
  id?: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${centered ? "text-center md:flex-col md:items-center" : ""}`}>
      <div className={centered ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <p className={`kicker ${centered ? "justify-center" : ""}`}>
          {kicker}
        </p>
        <h2 id={id} className="mt-4 text-[2.1rem] leading-[1.08] font-semibold sm:text-[2.6rem] lg:text-[2.9rem]">
          {title}
        </h2>
        {lede && <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-mist">{lede}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

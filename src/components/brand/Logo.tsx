import Image from "next/image";
import Link from "next/link";

/**
 * Official IYANEX logo (supplied vector files in public/brand/, unmodified).
 *
 * - iyanex-dark.svg      full lockup for dark backgrounds (with tagline)
 * - iyanex-dark-compact  same lockup without the tagline line, for small sizes
 *                        such as the navbar where the tagline would be ~2px tall
 * - iyanex-icon.svg      symbol only
 *
 * Rendered as <img> rather than inline SVG so the files' gradient ids never
 * collide when the logo appears more than once on a page.
 */
const LOCKUP = { width: 1545, height: 346 };
const ICON = { width: 420, height: 420 };

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <Image
      src="/brand/iyanex-icon.svg"
      alt=""
      aria-hidden="true"
      width={ICON.width}
      height={ICON.height}
      unoptimized
      className={className}
    />
  );
}

export function Logo({ withTagline = false, className = "" }: { withTagline?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="IYANEX home" className={`group inline-flex items-center ${className}`}>
      <Image
        src={withTagline ? "/brand/iyanex-dark.svg" : "/brand/iyanex-dark-compact.svg"}
        alt="IYANEX"
        width={LOCKUP.width}
        height={LOCKUP.height}
        unoptimized
        priority={!withTagline}
        className={`w-auto transition-transform duration-200 group-hover:-translate-y-0.5 ${withTagline ? "h-[4.5rem]" : "h-9 sm:h-10"}`}
      />
    </Link>
  );
}

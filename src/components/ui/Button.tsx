import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "md" | "lg";

// Colours come from tokens, so every variant also works inside a .theme-dark band
// (paper/ink swap roles there: a light button with dark text).
const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,scale] duration-200 ease-brand active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-200 motion-safe:hover:[&_svg]:translate-x-0.5 motion-safe:hover:[&_svg]:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary:
    "bg-paper text-ink-800 shadow-[0_1px_0_rgb(255_255_255/0.1)_inset,0_10px_24px_-14px_rgb(10_19_36/0.6)] hover:bg-teal hover:shadow-[0_12px_28px_-12px_var(--color-teal)]",
  accent:
    "bg-teal text-ink-800 shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_12px_32px_-12px_var(--color-teal)] hover:bg-paper hover:shadow-[0_14px_36px_-14px_var(--color-teal)]",
  outline:
    "border border-line-strong bg-transparent text-paper hover:border-teal hover:bg-teal/5 hover:text-teal",
  ghost: "text-teal hover:text-paper",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.92rem]",
  lg: "h-13 px-7 text-[0.98rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href">) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, className, children, ...rest }: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

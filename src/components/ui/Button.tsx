import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-medium tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,scale] duration-200 ease-brand active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-teal text-ink-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_8px_24px_-8px_rgb(5_199_181/0.55)] hover:bg-[#2fd6c6] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.4),0_10px_32px_-8px_rgb(5_199_181/0.7)]",
  outline: "border border-white/15 bg-white/[0.03] text-paper hover:border-white/30 hover:bg-white/[0.07]",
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

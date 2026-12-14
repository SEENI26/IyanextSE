"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ArrowUpRight, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navigation, type NavItem } from "@/content/site";

/** Section ids on the homepage that map to nav items. */
const SECTION_IDS = ["about", "services", "work", "insights", "contact"];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!enabled) return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
        else if (window.scrollY < 300) setActive("");
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));
    const onTop = () => window.scrollY < 300 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [enabled]);
  return active;
}

function isActive(item: NavItem, pathname: string, section: string) {
  if (pathname === "/") return item.href === "/" ? section === "" : item.section === section;
  return item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`));
}

function Dropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`nav-link inline-flex items-center gap-1.5 ${active ? "is-active" : ""}`}
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-3"
          >
            <ul className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-card border border-line bg-ink-700/95 p-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.7)] backdrop-blur-md">
              {item.children!.map((child) => (
                <li key={child.label}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-control px-3 py-2.5 transition-colors hover:bg-ink-600 focus-visible:bg-ink-600"
                  >
                    <span className="block text-[0.92rem] font-medium text-paper">{child.label}</span>
                    {child.description && <span className="mt-0.5 block text-[0.8rem] text-fog">{child.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const section = useActiveSection(pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen ? "border-b border-line/70 bg-ink-800/85 backdrop-blur-lg" : "border-b border-line bg-white"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-teal focus:px-4 focus:py-2 focus:text-ink-900"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container-site flex h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <Logo />

        </div>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active = isActive(item, pathname, section);
            return (
              <li key={item.label}>
                {item.children ? (
                  <Dropdown item={item} active={active} />
                ) : (
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={`nav-link ${active ? "is-active" : ""}`}>
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href="/contact" variant="primary">
              Let&rsquo;s talk <ArrowUpRight aria-hidden="true" size={17} />
            </ButtonLink>
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-line text-paper lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-y-auto border-t border-line bg-ink-800 lg:hidden"
          >
            <ul className="container-site flex flex-col py-6">
              {navigation.map((item) => (
                <li key={item.label} className="border-b border-line/60">
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    className="flex items-center py-3.5 font-[family-name:var(--font-newsreader)] text-[1.75rem] leading-[1.2] font-medium tracking-[-0.02em] text-paper italic hover:text-teal sm:text-[1.875rem]"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="-mt-1 grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href} onClick={closeMobile} className="block py-2 font-sans text-[0.9375rem] leading-6 font-[550] text-mist hover:text-teal sm:text-base">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="pt-8">
                <ButtonLink href="/contact" onClick={closeMobile} size="lg" className="w-full">
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  Let&rsquo;s talk
                </ButtonLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/contact-schema";

export type Service = (typeof SERVICE_OPTIONS)[number];

type Props = {
  value: Service | "";
  onChange: (service: Service) => void;
  error?: string;
};

export function ServiceSelect({ value, onChange, error }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const [active, setActive] = useState(0);
  const selected = value ? SERVICE_OPTIONS.indexOf(value) : -1;
  const last = SERVICE_OPTIONS.length - 1;

  function show(index: number) {
    const rect = trigger.current!.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    setAbove(below < 335 && rect.top - 84 > below);
    setActive(index);
    setOpen(true);
  }

  function choose(index: number) {
    onChange(SERVICE_OPTIONS[index]);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`cf-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const { key } = event;
    if (key === "Tab") {
      setOpen(false);
      return;
    }
    if (key === "Escape") setOpen(false);
    else if (key === "Enter" || key === " ") {
      if (open) choose(active);
      else show(Math.max(0, selected));
    } else if (key === "Home" || key === "End") show(key === "Home" ? 0 : last);
    else if (key === "ArrowDown" || key === "ArrowUp") {
      const down = key === "ArrowDown";
      if (!open) show(selected >= 0 ? selected : down ? 0 : last);
      else setActive(Math.max(0, Math.min(last, active + (down ? 1 : -1))));
    } else if (key.length === 1) {
      const now = Date.now();
      const text = (now - search.current.time < 650 ? search.current.text : "") + key.toLowerCase();
      search.current = { text, time: now };
      const match = SERVICE_OPTIONS.findIndex((option) => option.toLowerCase().startsWith(text));
      if (match >= 0) show(match);
    } else return;
    event.preventDefault();
  }

  return (
    <div ref={root} className="relative mt-2">
      <input type="hidden" name="service" value={value} />
      <button
        ref={trigger}
        id="cf-service"
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls="cf-services"
        aria-required="true"
        aria-activedescendant={open ? `cf-option-${active}` : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? "cf-service-error" : undefined}
        onClick={() => open ? setOpen(false) : show(Math.max(0, selected))}
        onKeyDown={handleKey}
        onBlur={() => setOpen(false)}
        className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-control border bg-field px-4 py-3 text-left text-base leading-6 transition-colors hover:border-teal focus-visible:outline-teal ${error ? "border-danger" : open ? "border-teal" : "border-line"}`}
      >
        <span className={value ? "text-paper" : "text-fog"}>{value || "Choose a service"}</span>
        <ChevronDown aria-hidden="true" size={19} className={`shrink-0 text-teal transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id="cf-services"
        role="listbox"
        aria-label="Service required"
        hidden={!open}
        className={`absolute inset-x-0 z-30 max-h-[min(21rem,42dvh)] overflow-y-auto overscroll-contain rounded-control border border-line bg-field p-1.5 shadow-[0_16px_40px_-12px_rgb(10_19_36/0.3)] ${above ? "bottom-full mb-2" : "top-full mt-2"}`}
      >
        {SERVICE_OPTIONS.map((option, i) => (
          <li
            key={option}
            id={`cf-option-${i}`}
            role="option"
            aria-selected={selected === i}
            onMouseDown={(e) => e.preventDefault()}
            onPointerMove={(e) => { if (e.pointerType === "mouse") setActive(i); }}
            onClick={() => choose(i)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-chip px-3 py-2 text-[0.94rem] font-medium ${active === i ? "bg-brand-900 text-teal" : "text-paper"}`}
          >
            {option}
            {selected === i && <Check size={18} className="shrink-0 text-teal" aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

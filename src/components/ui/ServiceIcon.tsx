import type { ServiceIcon as IconKey } from "@/content/home";

/**
 * Custom line icons, drawn on a 24px grid with 1.6 stroke to match the
 * reference's thin teal glyphs. currentColor so they inherit text colour.
 */
export function ServiceIcon({ name, className = "h-6 w-6" }: { name: IconKey; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {name === "web" && (
        <g {...common}>
          <path d="M8 7 3 12l5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m13.5 5-3 14" opacity=".55" />
        </g>
      )}
      {name === "whatsapp" && (
        <g {...common}>
          <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z" />
          <path d="M8 10h8M8 14h5" />
        </g>
      )}
      {name === "crm" && (
        <g {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20v-1a6.5 5 0 0 1 13 0v1M18 3l1.2 3.8L23 8l-3.8 1.2L18 13l-1.2-3.8L13 8l3.8-1.2Z" />
        </g>
      )}
      {name === "billing" && (
        <g {...common}>
          <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21ZM9 7h6M9 11h6M12 15h3" />
        </g>
      )}
      {name === "software" && (
        <g {...common}>
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </g>
      )}
      {name === "automation" && (
        <g {...common}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </g>
      )}
      {name === "growth" && (
        <g {...common}>
          <path d="M4 20v-3M9 20v-6M14 20v-9M19 20V5" />
          <path d="m15.5 6 3.5-2.5L21 7" opacity=".55" />
        </g>
      )}
      {name === "qa" && (
        <g {...common}>
          <path d="M12 3 4.5 6v5.5c0 4.4 3.2 8.1 7.5 9.5 4.3-1.4 7.5-5.1 7.5-9.5V6L12 3Z" />
          <path d="m8.8 12.2 2.3 2.3 4.4-4.6" />
        </g>
      )}
      {name === "ui" && (
        <g {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 8.5h18" />
          <path d="M7 12.5h5M7 16h8" opacity=".55" />
          <circle cx="16.5" cy="13.5" r="1.6" />
        </g>
      )}
    </svg>
  );
}

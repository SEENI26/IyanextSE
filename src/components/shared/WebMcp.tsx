"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/content/site";

type ToolHandle = { update?: (opts: unknown) => void; destroy?: () => void };
type ModelContext = {
  registerTool?: (opts: {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
  }) => ToolHandle | Promise<ToolHandle>;
};

declare global {
  interface Navigator {
    modelContext?: ModelContext;
  }
}

export function WebMcp() {
  const router = useRouter();
  useEffect(() => {
    const api = navigator.modelContext;
    if (!api?.registerTool) return;
    const handles: ToolHandle[] = [];
    const push = (h: ToolHandle | Promise<ToolHandle>) => {
      Promise.resolve(h).then((v) => handles.push(v)).catch(() => {});
    };

    push(
      api.registerTool({
        name: "open_contact_form",
        description: `Open the ${site.name} contact page so the visitor can send an enquiry. Use when the user wants to request a quote, start a project, or email the team.`,
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: () => {
          router.push("/contact");
          return { navigated_to: "/contact" };
        },
      })
    );

    push(
      api.registerTool({
        name: "list_services",
        description: `List the services ${site.name} offers, with a short description and a link to each.`,
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: () => ({
          services: [
            { id: "web", name: "Website development", url: "/services#web" },
            { id: "whatsapp", name: "WhatsApp management", url: "/services#whatsapp" },
            { id: "crm", name: "AI-powered CRM", url: "/services#crm" },
            { id: "billing", name: "Custom billing software", url: "/services#billing" },
          ],
        }),
      })
    );

    push(
      api.registerTool({
        name: "get_contact_details",
        description: `Return ${site.name}'s published contact details (email and phone) for a user who wants to reach out directly.`,
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: () => ({
          email: site.contact.email,
          phone: site.contact.phone,
          contact_page: `${site.url}/contact`,
        }),
      })
    );

    return () => {
      for (const h of handles) h.destroy?.();
    };
  }, [router]);

  return null;
}

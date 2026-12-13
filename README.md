# IYANEXT — website

Personal portfolio and platform for IYANEXT (Seenivasan Iyappan).
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Framer Motion · Zod.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

| Path | What |
|---|---|
| `src/content/site.ts` | Brand info, navigation, **contact details (fill these in)** |
| `src/content/projects.ts` | Portfolio entries and their engagement type |
| `src/content/home.ts` | Services, tech stack, process, **experience (empty until verified)**, article previews |
| `src/components/` | `brand/`, `layout/`, `ui/`, `home/`, `illustrations/` |
| `src/lib/contact-schema.ts` | Contact validation shared by the form and the API |
| `src/app/api/contact/route.ts` | Node.js endpoint for validating and saving enquiries |
| `docs/DESIGN_SYSTEM.md` | Tokens, type, components, motion, accessibility rules |

## Environment

`NEXT_PUBLIC_SITE_URL`: the public URL, used for canonical links, Open Graph, the sitemap and structured data.

## Build phases

- [x] Phase 1: design system + homepage UI
- [x] Phase 2/3: public pages (`/about`, `/services`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/privacy`, `/terms`)
- [ ] Phase 4: portfolio and blog content system
- [ ] Phase 5: FastAPI + MySQL backend
- [ ] Phase 6: admin dashboard
- [ ] Phase 7: client portal
- [ ] Phase 8: API integration
- [ ] Phase 9: security, functional and responsive testing
- [ ] Phase 10: production deployment

## Running the portfolio

Run `npm run build` followed by `npm start` on a Node.js server. The form writes one JSON file per enquiry to `.inbox/`, excluded from Git. Read the files on the server and reply manually. No notification email is sent.

For deployment, set `ENQUIRY_DIR` to a private persistent volume outside the public directory. Ephemeral hosting can lose messages. Restrict inbox access, remove enquiries when no longer needed and configure request limits at the hosting layer. Set `NEXT_PUBLIC_SITE_URL` before building.

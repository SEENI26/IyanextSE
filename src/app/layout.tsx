import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SpotlightTracker } from "@/components/ui/SpotlightTracker";
import { WebMcp } from "@/components/shared/WebMcp";
import { site } from "@/content/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/Manrope.ttf",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});
// Cabinet Grotesk (Fontshare, ITF Free Font License) for display type.
const cabinet = localFont({
  src: "./fonts/Cabinet.woff2",
  variable: "--font-cabinet",
  weight: "100 900",
  display: "swap",
});
const newsreader = localFont({
  src: "./fonts/Newsreader-Italic.ttf",
  variable: "--font-newsreader",
  weight: "200 800",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  verification: { google: "fYgfLKwAyFPeMEUwfkdx7FYvNKz8cM1Lu5ZiMwU497Y" },
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Web Development, Custom Software & AI Automation`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f8fa",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${cabinet.variable} ${newsreader.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll reveals may hide content; without JS everything stays visible. */}
        {/* Failsafe: if the app never hydrates (blocked script, slow network), drop .js after 4s so nothing stays hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__iyRevealReady)d.classList.remove('js')},4000)",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <SpotlightTracker />
        <WebMcp />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

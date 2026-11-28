import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { event, organiser } from "@/lib/event";
import { loaderInitScript } from "@/lib/loader";
import { themeInitScript } from "@/lib/theme";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
// import { ScrollProgress } from "@/components/ScrollProgress";
import { Cursor } from "@/components/Cursor";
import { SiteLoader } from "@/components/SiteLoader";
import { RouteProgress } from "@/components/RouteProgress";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${event.title}, 30 January 2027`, template: `%s | ${event.shortTitle}` },
  description: event.tagline,
  authors: [{ name: organiser.name, url: organiser.url || undefined }],
  publisher: organiser.name,
  openGraph: { title: event.title, description: event.tagline, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is set by the inline script before hydration, so React shouldn't warn about it
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: loaderInitScript }} />
      </head>
      <body>
        <MotionProvider>
          {/* <ScrollProgress /> */}
          <SiteLoader />
          <RouteProgress />
          <Cursor />
          <Nav />
          {/* Clips anything wider than the screen (the tilted strip, drifting text, sliding schedule) so
              phones never get sideways scrolling. "clip" keeps sticky elements working, unlike "hidden". */}
          <div className="overflow-x-clip">
            {children}
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import "@/styles/alto.css";
import "@/styles/alto-pages.css";
import "@/styles/alto-motion.css";
import "@/styles/alto-mobile.css";
import { Footer } from "@/components/modules/Layout/Footer";
import { SiteShell } from "@/components/modules/Layout/SiteShell";
import { display, sans, serif } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Alto Coffee · Rare coffee from above the clouds", template: "%s · Alto Coffee" },
  description: "Rare single-origin coffee from farms above 1,800 meters. Roasted every Tuesday in Denver, at your door by Thursday.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable}`}>
      <body>
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import "@/styles/alto.css";
import { display, sans, serif } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alto",
  description: "Alto",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}

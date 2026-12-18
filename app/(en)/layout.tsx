import type { Metadata, Viewport } from "next";
import { anuphan } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("en");

export const viewport: Viewport = { themeColor: "#0e0808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anuphan.variable}>
      <body>{children}</body>
    </html>
  );
}

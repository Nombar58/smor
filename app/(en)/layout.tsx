import type { Metadata, Viewport } from "next";
import { content } from "@/lib/content";
import { anuphan } from "@/lib/fonts";
import "../globals.css";

const { meta } = content.en;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: { title: meta.title, description: meta.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0e0808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anuphan.variable}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { contact, content, type Lang } from "./content";

const paths: Record<Lang, string> = { th: "/", en: "/en/" };

export function siteMetadata(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  // Share images live in public/. Rename the file when replacing one: LINE and Facebook cache by URL.
  const image = { url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: title };

  return {
    metadataBase: new URL("https://smorservices.com"),
    title,
    description,
    alternates: { canonical: paths[lang], languages: paths },
    openGraph: {
      title,
      description,
      type: "website",
      url: paths[lang],
      siteName: contact.company,
      locale: lang === "th" ? "th_TH" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

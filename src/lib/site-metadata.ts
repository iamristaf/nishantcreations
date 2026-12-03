import type { Metadata } from "next";

export function siteMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = `${title} | Nishant Creations`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Nishant Creations",
      title: socialTitle,
      description,
      url: path,
      images: [{ url: "/logo.png", width: 360, height: 360, alt: "Nishant Creations" }],
    },
    twitter: { card: "summary", title: socialTitle, description, images: ["/logo.png"] },
  };
}

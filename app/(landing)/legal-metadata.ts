import type { Metadata } from "next";

// The meta title, description and link-preview text for a legal page. Setting
// openGraph or twitter on a page replaces the layout's, so the share images and
// site name are repeated here to keep the same preview picture as the home page.
const images = [
  { url: "/og/og-wide.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Endpoint Leads real estate CRM on a laptop and phone" },
  { url: "/og/og-square.jpg", width: 1080, height: 1080, type: "image/jpeg", alt: "Endpoint Leads real estate CRM on a laptop and phone" },
];

export function legalMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Endpoint Leads",
      locale: "en_US",
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: images[0].url, alt: images[0].alt }],
    },
  };
}

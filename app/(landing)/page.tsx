import type { Metadata } from "next";
import OptionTwoPage from "./option-two-page";
import StructuredData from "./structured-data";

// The home page. Its sections live in this folder; "(landing)" is a route group,
// so it adds nothing to the address and this page is served at "/".

export const metadata: Metadata = {
  title: "AI-Powered Lead Management Software for Every Business | Endpoint Leads",
  description:
    "Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast.",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "AI-Powered Lead Management Software for Every Business | Endpoint Leads",
    description:
      "Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast.",
    images: [
      { url: "/og/og-wide.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Endpoint Leads real estate CRM on a laptop and phone" },
      { url: "/og/og-square.jpg", width: 1080, height: 1080, type: "image/jpeg", alt: "Endpoint Leads real estate CRM on a laptop and phone" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Lead Management Software for Every Business | Endpoint Leads",
    description:
      "Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast.",
    images: [{ url: "/og/og-wide.jpg", alt: "Endpoint Leads real estate CRM on a laptop and phone" }],
  },
};

export default function Page() {
  return (
    <>
      <StructuredData />
      <OptionTwoPage />
    </>
  );
}

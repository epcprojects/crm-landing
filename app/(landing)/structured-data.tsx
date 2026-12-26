import { siteConfig, siteUrl } from "../site-config";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Endpoint Clients",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icons/icon-512x512.png`,
        width: 512,
        height: 512,
      },
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Wah Cantt",
        addressRegion: "Punjab",
        postalCode: "47040",
        addressCountry: "PK",
      },
      brand: {
        "@type": "Brand",
        "@id": `${siteUrl}/#brand`,
        name: "Endpoint Leads",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Endpoint Leads",
      description: "Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast.",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "Endpoint Leads",
      url: siteUrl,
      description: "Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast.",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Customer Relationship Management",
      operatingSystem: "Web browser",
      browserRequirements: "Requires a modern web browser and internet connection.",
      featureList: [
        "AI lead management",
        "Client conversation history",
        "Agent roles and activity",
        "Project and status tracking",
        "Follow-up ownership and due dates",
        "Staff-only client notes",
      ],
      provider: { "@id": `${siteUrl}/#organization` },
      brand: { "@id": `${siteUrl}/#brand` },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Small and growing businesses, sales teams and agencies",
      },
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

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
      description: "Endpoint Leads is an advanced AI-Powered Real Estate business management solution. Manage all your Clients, Leads and Agent's activity from one place and Scale your business fast.",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "Endpoint Leads",
      url: siteUrl,
      description: "Endpoint Leads is an advanced AI-Powered Real Estate business management solution. Manage all your Clients, Leads and Agent's activity from one place and Scale your business fast.",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Customer Relationship Management",
      operatingSystem: "Web browser",
      browserRequirements: "Requires a modern web browser and internet connection.",
      featureList: [
        "Real estate lead management",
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
        audienceType: "Real estate offices, agencies and property sales teams",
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

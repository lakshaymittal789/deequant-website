import { services } from "@/config/services";
import { site } from "@/config/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": `${site.url}/#organization`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/images/logo-full.png`,
    image: `${site.url}/images/logo-full.png`,
    telephone: [site.contact.phoneE164, site.contact.phone2E164],
    email: site.contact.email,
    areaServed: { "@type": "Country", name: "India" },
    founder: {
      "@type": "Person",
      name: site.ceo.name,
      jobTitle: "Founder & CEO",
      hasCredential: "Chartered Wealth Manager® (USA)",
      image: `${site.url}/images/ceo-sanjay-mittal.jpg`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.addressParts.street,
      addressLocality: site.contact.addressParts.locality,
      addressRegion: site.contact.addressParts.region,
      postalCode: site.contact.addressParts.postalCode,
      addressCountry: site.contact.addressParts.country,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

import { servicePages } from "./service-data";
import { siteConfig } from "./site-config";

export const englishHomeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phoneE164,
      description:
        "Doorstep AC, refrigerator, geyser, washing machine, and microwave repair in Delhi.",
      address: {
        "@type": "PostalAddress",
        ...siteConfig.address,
      },
      geo: {
        "@type": "GeoCoordinates",
        ...siteConfig.geo,
      },
      hasMap: siteConfig.mapsUrl,
      areaServed: [
        {
          "@type": "City",
          name: "Delhi",
        },
        ...siteConfig.serviceAreas.map((area) => ({
          "@type": "Place",
          name: `${area}, Delhi`,
        })),
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "21:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Delhi appliance repair services",
        itemListElement: servicePages.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            url: `${siteConfig.url}/services/${service.slug}`,
            areaServed: "Delhi",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.url}/#business`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export const hindiHomeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.url}/hi#webpage`,
  url: `${siteConfig.url}/hi`,
  name: "दिल्ली में होम अप्लायंस रिपेयर",
  description:
    "बुराड़ी स्थित Utkarsh Services से दिल्ली में AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव की डोरस्टेप रिपेयर बुक करें।",
  inLanguage: "hi-IN",
  isPartOf: {
    "@id": `${siteConfig.url}/#website`,
  },
  about: {
    "@id": `${siteConfig.url}/#business`,
  },
};

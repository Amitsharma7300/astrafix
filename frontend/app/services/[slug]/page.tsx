import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MobileActionBar from "../../mobile-action-bar";
import { getServicePage, servicePages } from "../../service-data";
import ServiceAreaList from "../../service-area-list";
import { siteConfig, whatsappUrl } from "../../site-config";

type ServiceRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);

  if (!service) {
    return {};
  }

  const canonical = `/services/${service.slug}`;

  return {
    title: service.name,
    description: service.description,
    alternates: {
      canonical,
      languages: {
        "en-IN": canonical,
        "hi-IN": `/hi/services/${service.slug}`,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      title: `${service.name} | ${siteConfig.name}`,
      description: service.description,
      siteName: siteConfig.name,
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.name} | ${siteConfig.name}`,
      description: service.description,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getServicePage(slug);

  if (!service) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/services/${service.slug}`;
  const bookingMessage = encodeURIComponent(
    `Hello Utkarsh Services, I need ${service.shortName.toLowerCase()} in Delhi. Please help me book a visit.`,
  );
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: canonicalUrl,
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
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phoneE164,
      address: {
        "@type": "PostalAddress",
        ...siteConfig.address,
      },
      geo: {
        "@type": "GeoCoordinates",
        ...siteConfig.geo,
      },
      hasMap: siteConfig.mapsUrl,
    },
    serviceType: service.shortName,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#service-main">
        Skip to main content
      </a>

      <header className="seo-header">
        <div className="section-inner seo-header-inner">
          <Link className="brand-mark" href="/" aria-label="Utkarsh Services home">
            <span className="brand-monogram">US</span>
            <span className="brand-copy">
              <strong>Utkarsh Services</strong>
              <small>Delhi appliance care</small>
            </span>
          </Link>
          <nav aria-label="Service page navigation">
            <Link className="seo-nav-secondary" href="/#services">
              All services
            </Link>
            <a href={`tel:${siteConfig.phoneE164}`}>Call now</a>
          </nav>
        </div>
      </header>

      <main className="seo-service-page" id="service-main">
        <div className="section-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortName}</span>
          </nav>
        </div>

        <section className="seo-service-hero">
          <div className="section-inner seo-service-hero-grid">
            <div>
              <p className="eyebrow">Doorstep service · Delhi</p>
              <h1>{service.title}</h1>
              <p className="seo-lead">{service.description}</p>
              <div className="seo-location-pill">
                Based in Sant Nagar, Burari, Delhi · Bookings subject to slot availability
              </div>
              <div className="hero-actions">
                <a
                  className="primary-button"
                  href={`${whatsappUrl}?text=${bookingMessage}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Book on WhatsApp
                </a>
                <a className="secondary-button dark-outline" href={`tel:${siteConfig.phoneE164}`}>
                  Call {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="seo-service-image">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </div>
          </div>
        </section>

        <section className="section seo-detail-section">
          <div className="section-inner seo-two-column">
            <div>
              <p className="eyebrow">Common problems</p>
              <h2>When to book {service.shortName.toLowerCase()}</h2>
              <ul className="seo-check-list">
                {service.symptoms.map((symptom) => (
                  <li key={symptom}>{symptom}</li>
                ))}
              </ul>
            </div>
            <div className="seo-info-card">
              <p className="eyebrow">Visit checklist</p>
              <h2>What the service visit can cover</h2>
              <ul className="seo-check-list">
                {service.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Final work and any parts requirement depend on inspection. The issue and
                estimate are explained before repair work proceeds.
              </p>
            </div>
          </div>
        </section>

        <section className="section seo-area-section">
          <div className="section-inner seo-area-grid">
            <div>
              <p className="eyebrow">Local Delhi service</p>
              <h2>{service.shortName} from Sant Nagar, Burari, Delhi</h2>
              <p>
                Utkarsh Services is located at {siteConfig.fullAddress}. Doorstep
                bookings are accepted across Delhi according to technician and slot
                availability. Send your locality and PIN code for confirmation.
              </p>
              <ServiceAreaList areas={siteConfig.serviceAreas} dark />
            </div>
            <div className="seo-address-card">
              <strong>Utkarsh Services</strong>
              <span>{siteConfig.fullAddress}</span>
              <span>Open daily · 8:00 AM–9:00 PM</span>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">
                View location on Google Maps
              </a>
            </div>
          </div>
        </section>

        <section className="section seo-faq-section">
          <div className="section-inner seo-two-column">
            <div>
              <p className="eyebrow">Service FAQ</p>
              <h2>Questions about {service.shortName.toLowerCase()} in Delhi</h2>
            </div>
            <div className="seo-faq-list">
              {service.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section seo-related-section">
          <div className="section-inner">
            <p className="eyebrow">More appliance services</p>
            <h2>Other repair services in Delhi</h2>
            <div className="seo-related-grid">
              {servicePages
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <Link href={`/services/${item.slug}`} key={item.slug}>
                    <strong>{item.shortName}</strong>
                    <span>View Delhi service details →</span>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <section className="seo-final-cta">
          <div className="section-inner">
            <p className="eyebrow">Ready to book?</p>
            <h2>Tell us the appliance, problem, and your Delhi locality.</h2>
            <div className="hero-actions">
              <a
                className="primary-button"
                href={`${whatsappUrl}?text=${bookingMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Utkarsh Services
              </a>
              <a className="secondary-button" href={`tel:${siteConfig.phoneE164}`}>
                Call now
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="seo-page-footer">
        <div className="section-inner">
          <strong>Utkarsh Services</strong>
          <span>Appliance repair in Delhi · Sant Nagar, Burari 110084</span>
          <Link href="/">Return to homepage</Link>
        </div>
      </footer>
      <MobileActionBar />
    </>
  );
}

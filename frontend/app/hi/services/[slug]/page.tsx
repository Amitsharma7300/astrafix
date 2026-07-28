import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MobileActionBar from "../../../mobile-action-bar";
import {
  getHindiServicePage,
  hindiServicePages,
} from "../../../hindi-service-data";
import ServiceAreaList from "../../../service-area-list";
import { siteConfig, whatsappUrl } from "../../../site-config";

type HindiServiceRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return hindiServicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: HindiServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getHindiServicePage(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.name,
    description: service.description,
    alternates: {
      canonical: `/hi/services/${service.slug}`,
      languages: {
        "en-IN": `/services/${service.slug}`,
        "hi-IN": `/hi/services/${service.slug}`,
        "x-default": `/services/${service.slug}`,
      },
    },
    openGraph: {
      type: "website",
      locale: "hi_IN",
      url: `/hi/services/${service.slug}`,
      title: `${service.name} | ${siteConfig.name}`,
      description: service.description,
      siteName: siteConfig.name,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function HindiServicePage({
  params,
}: HindiServiceRouteProps) {
  const { slug } = await params;
  const service = getHindiServicePage(slug);

  if (!service) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/hi/services/${service.slug}`;
  const bookingText = encodeURIComponent(
    `नमस्ते Utkarsh Services, मुझे दिल्ली में ${service.shortName} विजिट बुक करनी है.`,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: service.name,
        description: service.description,
        url: canonicalUrl,
        inLanguage: "hi-IN",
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
          "@id": `${siteConfig.url}/#business`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "हिन्दी होम",
            item: `${siteConfig.url}/hi`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.name,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#hindi-service-main">
        मुख्य सामग्री पर जाएं
      </a>
      <header className="seo-header">
        <div className="section-inner seo-header-inner">
          <Link className="brand-mark" href="/hi" aria-label="Utkarsh Services हिन्दी होम">
            <span className="brand-monogram">US</span>
            <span className="brand-copy">
              <strong>Utkarsh Services</strong>
              <small>दिल्ली अप्लायंस केयर</small>
            </span>
          </Link>
          <nav aria-label="सर्विस पेज नेविगेशन">
            <Link
              className="seo-language-switch"
              href={`/services/${service.slug}`}
              lang="en-IN"
            >
              <span className="language-label-full">English</span>
              <span className="language-label-short">EN</span>
            </Link>
            <a href={`tel:${siteConfig.phoneE164}`}>कॉल करें</a>
          </nav>
        </div>
      </header>

      <main className="seo-service-page" id="hindi-service-main" lang="hi-IN">
        <div className="section-inner">
          <nav className="breadcrumbs" aria-label="ब्रेडक्रंब">
            <Link href="/hi">हिन्दी होम</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortName}</span>
          </nav>
        </div>

        <section className="seo-service-hero">
          <div className="section-inner seo-service-hero-grid">
            <div>
              <p className="eyebrow">डोरस्टेप सर्विस · दिल्ली</p>
              <h1>{service.title}</h1>
              <p className="seo-lead">{service.description}</p>
              <div className="seo-location-pill">
                संत नगर, बुराड़ी, दिल्ली से सर्विस · स्लॉट उपलब्धता के अनुसार
              </div>
              <div className="hero-actions">
                <a
                  className="primary-button"
                  href={`${whatsappUrl}?text=${bookingText}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  व्हाट्सऐप पर बुक करें
                </a>
                <a className="secondary-button dark-outline" href={`tel:${siteConfig.phoneE164}`}>
                  {siteConfig.phoneDisplay}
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
              <p className="eyebrow">सामान्य समस्याएं</p>
              <h2>{service.shortName} कब बुक करें</h2>
              <ul className="seo-check-list">
                {service.symptoms.map((symptom) => (
                  <li key={symptom}>{symptom}</li>
                ))}
              </ul>
            </div>
            <div className="seo-info-card">
              <p className="eyebrow">विजिट चेकलिस्ट</p>
              <h2>सर्विस विजिट में क्या जांच हो सकती है</h2>
              <ul className="seo-check-list">
                {service.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                अंतिम काम और पार्ट्स की जरूरत जांच पर निर्भर है. रिपेयर शुरू होने
                से पहले समस्या और अनुमान समझाया जाता है.
              </p>
            </div>
          </div>
        </section>

        <section className="section seo-area-section">
          <div className="section-inner seo-area-grid">
            <div>
              <p className="eyebrow">दिल्ली लोकल सर्विस</p>
              <h2>संत नगर, बुराड़ी, दिल्ली से {service.shortName}</h2>
              <p>
                Utkarsh Services का पता {siteConfig.fullAddress} है. दिल्ली में
                बुकिंग टेक्नीशियन और स्लॉट उपलब्धता के अनुसार ली जाती है. अपनी
                लोकेशन और पिन कोड व्हाट्सऐप पर भेजें.
              </p>
              <ServiceAreaList areas={siteConfig.serviceAreas} dark language="hi" />
            </div>
            <div className="seo-address-card">
              <strong>Utkarsh Services</strong>
              <span>{siteConfig.fullAddress}</span>
              <span>हर दिन · सुबह 8:00 से रात 9:00 बजे</span>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">
                Google Maps पर देखें
              </a>
            </div>
          </div>
        </section>

        <section className="section seo-faq-section">
          <div className="section-inner seo-two-column">
            <div>
              <p className="eyebrow">सर्विस FAQ</p>
              <h2>दिल्ली में {service.shortName} के सवाल</h2>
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
            <p className="eyebrow">अन्य सर्विस</p>
            <h2>दिल्ली में दूसरी अप्लायंस रिपेयर सर्विस</h2>
            <div className="seo-related-grid">
              {hindiServicePages
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <Link href={`/hi/services/${item.slug}`} key={item.slug}>
                    <strong>{item.shortName}</strong>
                    <span>पूरी जानकारी देखें →</span>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        <section className="seo-final-cta">
          <div className="section-inner">
            <p className="eyebrow">बुकिंग के लिए तैयार?</p>
            <h2>अप्लायंस, समस्या और अपनी दिल्ली लोकेशन बताएं.</h2>
            <div className="hero-actions">
              <a
                className="primary-button"
                href={`${whatsappUrl}?text=${bookingText}`}
                target="_blank"
                rel="noreferrer"
              >
                व्हाट्सऐप पर आगे बढ़ें
              </a>
              <a className="secondary-button" href={`tel:${siteConfig.phoneE164}`}>
                अभी कॉल करें
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="seo-page-footer">
        <div className="section-inner">
          <strong>Utkarsh Services</strong>
          <span>दिल्ली अप्लायंस रिपेयर · संत नगर, बुराड़ी 110084</span>
          <Link href="/hi">हिन्दी होम</Link>
        </div>
      </footer>
      <MobileActionBar language="hi" />
    </>
  );
}

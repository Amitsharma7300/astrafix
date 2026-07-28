import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hindiServicePages } from "../hindi-service-data";
import MobileActionBar from "../mobile-action-bar";
import ServiceAreaList from "../service-area-list";
import { siteConfig, whatsappUrl } from "../site-config";

export const metadata: Metadata = {
  title: "दिल्ली में होम अप्लायंस रिपेयर",
  description:
    "बुराड़ी स्थित Utkarsh Services से दिल्ली में AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव की डोरस्टेप रिपेयर बुक करें.",
  alternates: {
    canonical: "/hi",
    languages: {
      "en-IN": "/",
      "hi-IN": "/hi",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi",
    title: "दिल्ली में होम अप्लायंस रिपेयर | Utkarsh Services",
    description:
      "बुराड़ी से दिल्ली में AC और जरूरी होम अप्लायंस की डोरस्टेप रिपेयर बुकिंग.",
    siteName: siteConfig.name,
  },
};

const hindiHomeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.url}/hi#webpage`,
  url: `${siteConfig.url}/hi`,
  name: "दिल्ली में होम अप्लायंस रिपेयर",
  inLanguage: "hi-IN",
  about: {
    "@id": `${siteConfig.url}/#business`,
  },
};

export default function HindiHomePage() {
  const bookingText = encodeURIComponent(
    "नमस्ते Utkarsh Services, मुझे दिल्ली में अप्लायंस रिपेयर विजिट बुक करनी है.",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hindiHomeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#hindi-main">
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
          <nav aria-label="भाषा और संपर्क">
            <Link className="seo-language-switch" href="/" lang="en-IN">
              <span className="language-label-full">English</span>
              <span className="language-label-short">EN</span>
            </Link>
            <a href={`tel:${siteConfig.phoneE164}`}>कॉल करें</a>
          </nav>
        </div>
      </header>

      <main className="seo-service-page" id="hindi-main" lang="hi-IN">
        <section className="seo-service-hero">
          <div className="section-inner seo-service-hero-grid">
            <div>
              <p className="eyebrow">दिल्ली डोरस्टेप अप्लायंस केयर</p>
              <h1>दिल्ली में AC और होम अप्लायंस रिपेयर</h1>
              <p className="seo-lead">
                बुराड़ी स्थित Utkarsh Services से AC, फ्रिज, गीजर, वॉशिंग मशीन
                और माइक्रोवेव की जांच और रिपेयर विजिट बुक करें.
              </p>
              <div className="seo-location-pill">
                संत नगर, बुराड़ी, दिल्ली 110084 · स्लॉट उपलब्धता के अनुसार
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
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85"
                alt="दिल्ली में होम अप्लायंस रिपेयर के लिए तैयार टेक्नीशियन"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </div>
          </div>
        </section>

        <section className="section seo-detail-section">
          <div className="section-inner">
            <p className="eyebrow">हमारी सर्विस</p>
            <h2>दिल्ली में जरूरी अप्लायंस रिपेयर</h2>
            <p className="seo-section-intro">
              हर सर्विस पेज पर सामान्य समस्याएं, विजिट में होने वाली जांच और
              बुकिंग से पहले जरूरी जानकारी दी गई है.
            </p>
            <div className="hindi-service-grid">
              {hindiServicePages.map((service) => (
                <Link href={`/hi/services/${service.slug}`} key={service.slug}>
                  <strong>{service.shortName}</strong>
                  <span>{service.description}</span>
                  <b>पूरी जानकारी देखें →</b>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section seo-area-section">
          <div className="section-inner seo-area-grid">
            <div>
              <p className="eyebrow">लोकल दिल्ली सर्विस</p>
              <h2>बुराड़ी से पूरे दिल्ली में बुकिंग</h2>
              <p>
                Utkarsh Services का पता {siteConfig.fullAddress} है. अपनी दिल्ली
                लोकेशन और पिन कोड व्हाट्सऐप पर भेजें. टेक्नीशियन और स्लॉट उपलब्धता
                के अनुसार विजिट कन्फर्म की जाती है.
              </p>
              <ServiceAreaList areas={siteConfig.serviceAreas} dark language="hi" />
            </div>
            <div className="seo-address-card">
              <strong>Utkarsh Services</strong>
              <span>{siteConfig.fullAddress}</span>
              <span>हर दिन · सुबह 8:00 से रात 9:00 बजे</span>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">
                Google Maps पर लोकेशन देखें
              </a>
            </div>
          </div>
        </section>

        <section className="section seo-faq-section">
          <div className="section-inner seo-two-column">
            <div>
              <p className="eyebrow">सामान्य सवाल</p>
              <h2>दिल्ली रिपेयर बुकिंग की जानकारी</h2>
            </div>
            <div className="seo-faq-list">
              <details>
                <summary>विजिट कैसे बुक करें?</summary>
                <p>
                  अप्लायंस, ब्रांड, मॉडल, समस्या, दिल्ली लोकेशन और पसंदीदा समय
                  कॉल या व्हाट्सऐप पर भेजें.
                </p>
              </details>
              <details>
                <summary>क्या रिपेयर से पहले अनुमान मिलता है?</summary>
                <p>
                  पहले अप्लायंस की जांच होती है. संभावित खराबी और जरूरी काम
                  समझाकर रिपेयर से पहले अनुमान शेयर किया जाता है.
                </p>
              </details>
              <details>
                <summary>क्या आज ही स्लॉट मिल सकता है?</summary>
                <p>
                  आज का स्लॉट आपकी लोकेशन, अप्लायंस और टेक्नीशियन उपलब्धता पर
                  निर्भर है. जल्दी कन्फर्मेशन के लिए कॉल या व्हाट्सऐप करें.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="seo-final-cta">
          <div className="section-inner">
            <p className="eyebrow">विजिट बुक करें</p>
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
          <Link href="/">English website</Link>
        </div>
      </footer>
      <MobileActionBar language="hi" />
    </>
  );
}

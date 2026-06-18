"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { useState } from "react";

type Language = "en" | "hi";

const brands = [
  "LG",
  "Samsung",
  "Whirlpool",
  "Voltas",
  "Bosch",
  "IFB",
  "Godrej",
  "Panasonic",
];

const marqueeLogos = [
  "BestCare",
  "REPARIE",
  "SUPERFIX",
  "buildOn",
  "CoolMate",
  "HomeShield",
];

const copy = {
  en: {
    topLine: "Premium doorstep appliance repair for homes, shops, and offices",
    open: "Open 8 AM to 9 PM",
    sameDay: "Same-day slots",
    nav: {
      home: "Home",
      services: "Services",
      process: "Process",
      about: "About",
      reviews: "Reviews",
      brands: "Brands",
      contact: "Contact",
    },
    whatsapp: "WhatsApp",
    callNow: "Call now",
    hero: {
      eyebrow: "White-glove appliance care",
      title: "Premium AC, fridge, geyser, washer and microwave repair.",
      body: "AstraFix Home Services brings expert diagnosis, clean workmanship, and fast booking for the appliances your home depends on every day.",
      primary: "Book a technician",
      secondary: "View services",
    },
    heroPanel: {
      label: "Priority Care Desk",
      title: "Fast visit. Clear estimate. Neat repair.",
      items: ["Verified technician visit", "Multi-brand repair support", "Service status updates"],
    },
    heroStats: [
      { value: "12K+", label: "Appliances serviced" },
      { value: "4.9", label: "Average customer rating" },
      { value: "60 min", label: "Fast callback window" },
    ],
    highlights: [
      "Same-day visit slots",
      "Transparent service estimate",
      "Trained appliance technicians",
      "Repair assurance on completed work",
    ],
    servicesHeading: {
      eyebrow: "Services",
      title: "One premium repair team for every essential appliance.",
      body: "Clear diagnosis, careful handling, and neat finishing for homes, rental flats, shops, offices, and small businesses.",
      book: "Book",
    },
    services: [
      {
        title: "AC Repair",
        text: "Cooling diagnostics, gas refill checks, coil cleaning, compressor issues, and seasonal maintenance for split and window AC units.",
        image:
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
        accent: "Cooling",
      },
      {
        title: "Fridge Repair",
        text: "Fast help for low cooling, water leakage, thermostat faults, door gasket issues, and unusual compressor noise.",
        image:
          "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80",
        accent: "Freshness",
      },
      {
        title: "Geyser Repair",
        text: "Heating element replacement, wiring inspection, leakage checks, thermostat repair, and safe installation support.",
        image:
          "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
        accent: "Heating",
      },
      {
        title: "Washing Machine Repair",
        text: "Top-load, front-load, and semi-automatic service for drainage issues, drum noise, motor faults, and vibration problems.",
        image:
          "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
        accent: "Laundry",
      },
      {
        title: "Microwave Repair",
        text: "Door switch faults, heating failure, sparking, display issues, turntable problems, and performance checks.",
        image:
          "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
        accent: "Kitchen",
      },
    ],
    process: {
      eyebrow: "How it works",
      title: "A repair experience designed to feel calm, premium, and clear.",
      body: "Good repair is not only about tools. It is timing, diagnosis, communication, parts guidance, and the confidence that the appliance was tested before the technician leaves.",
      steps: [
        {
          title: "Tell us the issue",
          text: "Share the appliance model, symptoms, location, and preferred visit slot.",
        },
        {
          title: "Expert inspection",
          text: "A technician checks the fault, explains the cause, and shares the estimate first.",
        },
        {
          title: "Clean repair work",
          text: "The appliance is repaired with careful handling, neat tools, and part guidance.",
        },
        {
          title: "Final performance check",
          text: "We test cooling, heating, washing, power, leaks, noise, and safety before closing.",
        },
      ],
    },
    about: {
      eyebrow: "About AstraFix",
      title: "Built for homes that want repair work done properly.",
      body: "AstraFix is a sample premium appliance repair brand focused on punctual visits, honest inspection, careful workmanship, and respectful service inside every home.",
      points: ["Clean uniforms", "Job-card reporting", "Parts guidance", "Post-service checks"],
    },
    banner: {
      eyebrow: "Priority booking",
      title: "Emergency cooling, heating, and washing issues handled fast.",
      cta: "Request urgent visit",
    },
    reviews: {
      eyebrow: "Reviews",
      title: "Trust-building content before the first call.",
      body: "These testimonial cards are written as placeholders. Replace them with real customer feedback when the shop starts collecting reviews.",
      items: [
        {
          name: "Riya Sharma",
          text: "The AC service felt professional from the first call. Clean work, clear pricing, and the cooling improved the same evening.",
          tag: "AC repair",
        },
        {
          name: "Aman Verma",
          text: "My fridge stopped cooling before a family event. AstraFix checked it quickly and explained every step before repairing it.",
          tag: "Fridge repair",
        },
        {
          name: "Neha Kapoor",
          text: "The washing machine was making heavy noise. The technician fixed the drum issue and left the area spotless.",
          tag: "Washer repair",
        },
      ],
    },
    brands: {
      eyebrow: "Brands",
      title: "Service support for leading appliance brands.",
      body: "Use this area for the brands your shop supports. These are placeholders for now and can be changed anytime.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Answers customers usually need before booking.",
      items: [
        {
          question: "Do you repair all appliance brands?",
          answer:
            "Yes. The website is designed for multi-brand service and the supported brand list can be edited for your exact shop.",
        },
        {
          question: "Can customers book same-day repair?",
          answer:
            "Yes. Same-day slots are highlighted across the design and can be connected to WhatsApp, phone, or a real booking backend.",
        },
        {
          question: "Is the service estimate shown before repair?",
          answer:
            "The content is written around transparent diagnosis: inspect first, explain the issue, then share the estimate.",
        },
        {
          question: "Which appliances are included?",
          answer:
            "AC, refrigerator, geyser, washing machine, and microwave repair are all included in the current service sections.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Book repair support without the back-and-forth.",
      body: "Share the appliance, issue, and your preferred visit time. The design is ready for a real phone number, WhatsApp link, or booking backend when you want to connect it.",
      hours: "Open daily, 8:00 AM to 9:00 PM",
    },
    form: {
      name: "Full name",
      namePlaceholder: "Your name",
      phone: "Phone number",
      appliance: "Appliance",
      select: "Select service",
      details: "Issue details",
      detailsPlaceholder: "Tell us what is not working",
      submit: "Request visit",
      status:
        "Request noted. Add your real booking backend or WhatsApp link when the shop details are ready.",
    },
    footer: {
      serviceLinks: ["AC and cooling", "Kitchen appliances", "Laundry appliances"],
      company: "Company",
      services: "Services",
      bookNow: "Book now",
      description: "AC, fridge, geyser, washing machine and microwave repair.",
    },
  },
  hi: {
    topLine: "घर, दुकान और ऑफिस के लिए प्रीमियम डोरस्टेप अप्लायंस रिपेयर",
    open: "सुबह 8 बजे से रात 9 बजे तक",
    sameDay: "आज ही सर्विस स्लॉट",
    nav: {
      home: "होम",
      services: "सर्विस",
      process: "प्रक्रिया",
      about: "हमारे बारे में",
      reviews: "रिव्यू",
      brands: "ब्रांड",
      contact: "संपर्क",
    },
    whatsapp: "व्हाट्सऐप",
    callNow: "कॉल करें",
    hero: {
      eyebrow: "प्रीमियम अप्लायंस केयर",
      title: "AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर.",
      body: "AstraFix Home Services आपके घर के जरूरी उपकरणों के लिए तेज बुकिंग, साफ काम और भरोसेमंद टेक्नीशियन सपोर्ट देता है.",
      primary: "टेक्नीशियन बुक करें",
      secondary: "सर्विस देखें",
    },
    heroPanel: {
      label: "प्रायोरिटी केयर डेस्क",
      title: "तेज विजिट. साफ अनुमान. बेहतर रिपेयर.",
      items: ["वेरिफाइड टेक्नीशियन विजिट", "मल्टी-ब्रांड रिपेयर सपोर्ट", "सर्विस स्टेटस अपडेट"],
    },
    heroStats: [
      { value: "12K+", label: "अप्लायंस सर्विस किए" },
      { value: "4.9", label: "औसत ग्राहक रेटिंग" },
      { value: "60 मिनट", label: "तेज कॉलबैक समय" },
    ],
    highlights: [
      "आज ही विजिट स्लॉट",
      "साफ सर्विस अनुमान",
      "ट्रेंड अप्लायंस टेक्नीशियन",
      "रिपेयर के बाद भरोसेमंद चेक",
    ],
    servicesHeading: {
      eyebrow: "सर्विस",
      title: "हर जरूरी अप्लायंस के लिए एक प्रीमियम रिपेयर टीम.",
      body: "घर, किराये के फ्लैट, दुकान, ऑफिस और छोटे बिजनेस के लिए साफ डायग्नोसिस, सावधानी से हैंडलिंग और प्रोफेशनल फिनिश.",
      book: "बुक करें",
    },
    services: [
      {
        title: "AC रिपेयर",
        text: "कूलिंग जांच, गैस रिफिल चेक, कॉइल क्लीनिंग, कंप्रेसर समस्या और स्प्लिट या विंडो AC मेंटेनेंस.",
        image:
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
        accent: "कूलिंग",
      },
      {
        title: "फ्रिज रिपेयर",
        text: "कम कूलिंग, पानी लीकेज, थर्मोस्टेट खराबी, डोर गैस्केट और कंप्रेसर आवाज की तेज जांच.",
        image:
          "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=80",
        accent: "फ्रेशनेस",
      },
      {
        title: "गीजर रिपेयर",
        text: "हीटिंग एलिमेंट, वायरिंग, लीकेज, थर्मोस्टेट रिपेयर और सुरक्षित इंस्टॉलेशन सपोर्ट.",
        image:
          "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
        accent: "हीटिंग",
      },
      {
        title: "वॉशिंग मशीन रिपेयर",
        text: "टॉप-लोड, फ्रंट-लोड और सेमी-ऑटोमेटिक मशीन में ड्रेनेज, ड्रम आवाज, मोटर और वाइब्रेशन समस्या.",
        image:
          "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
        accent: "लॉन्ड्री",
      },
      {
        title: "माइक्रोवेव रिपेयर",
        text: "डोर स्विच, हीटिंग फेलियर, स्पार्किंग, डिस्प्ले, टर्नटेबल और परफॉर्मेंस चेक.",
        image:
          "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80",
        accent: "किचन",
      },
    ],
    process: {
      eyebrow: "कैसे काम करता है",
      title: "रिपेयर अनुभव जो साफ, प्रीमियम और भरोसेमंद लगे.",
      body: "अच्छा रिपेयर सिर्फ टूल्स से नहीं होता. सही समय, सही जांच, साफ बातचीत, पार्ट्स गाइडेंस और अंतिम टेस्ट भी उतने ही जरूरी हैं.",
      steps: [
        {
          title: "समस्या बताएं",
          text: "अप्लायंस मॉडल, समस्या, लोकेशन और पसंदीदा विजिट टाइम शेयर करें.",
        },
        {
          title: "एक्सपर्ट जांच",
          text: "टेक्नीशियन खराबी जांचता है, कारण बताता है और पहले अनुमान शेयर करता है.",
        },
        {
          title: "साफ रिपेयर काम",
          text: "अप्लायंस को सावधानी, साफ टूल्स और सही पार्ट्स गाइडेंस के साथ रिपेयर किया जाता है.",
        },
        {
          title: "अंतिम परफॉर्मेंस चेक",
          text: "कूलिंग, हीटिंग, वॉशिंग, पावर, लीकेज, आवाज और सेफ्टी चेक किए जाते हैं.",
        },
      ],
    },
    about: {
      eyebrow: "AstraFix के बारे में",
      title: "उन घरों के लिए जो रिपेयर काम सही तरीके से चाहते हैं.",
      body: "AstraFix एक सैंपल प्रीमियम अप्लायंस रिपेयर ब्रांड है जो समय पर विजिट, ईमानदार जांच, साफ काम और घर के अंदर सम्मानजनक सर्विस पर फोकस करता है.",
      points: ["साफ यूनिफॉर्म", "जॉब-कार्ड रिपोर्टिंग", "पार्ट्स गाइडेंस", "पोस्ट-सर्विस चेक"],
    },
    banner: {
      eyebrow: "प्रायोरिटी बुकिंग",
      title: "कूलिंग, हीटिंग और वॉशिंग की इमरजेंसी समस्या जल्दी हैंडल करें.",
      cta: "अर्जेंट विजिट मांगें",
    },
    reviews: {
      eyebrow: "रिव्यू",
      title: "पहली कॉल से पहले भरोसा बनाने वाला कंटेंट.",
      body: "ये टेस्टिमोनियल कार्ड अभी प्लेसहोल्डर हैं. दुकान के असली ग्राहक रिव्यू आने पर इन्हें बदल सकते हैं.",
      items: [
        {
          name: "रिया शर्मा",
          text: "AC सर्विस पहली कॉल से ही प्रोफेशनल लगी. साफ काम, साफ कीमत और उसी शाम कूलिंग बेहतर हो गई.",
          tag: "AC रिपेयर",
        },
        {
          name: "अमन वर्मा",
          text: "फैमिली इवेंट से पहले फ्रिज ने कूलिंग बंद कर दी. AstraFix ने जल्दी जांच की और हर स्टेप समझाया.",
          tag: "फ्रिज रिपेयर",
        },
        {
          name: "नेहा कपूर",
          text: "वॉशिंग मशीन बहुत आवाज कर रही थी. टेक्नीशियन ने ड्रम समस्या ठीक की और जगह साफ छोड़ी.",
          tag: "वॉशर रिपेयर",
        },
      ],
    },
    brands: {
      eyebrow: "ब्रांड",
      title: "लीडिंग अप्लायंस ब्रांड्स के लिए सर्विस सपोर्ट.",
      body: "यहां आपकी दुकान जिन ब्रांड्स को सपोर्ट करती है उन्हें दिखाया जा सकता है. अभी ये प्लेसहोल्डर हैं.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "बुकिंग से पहले ग्राहकों के सामान्य सवाल.",
      items: [
        {
          question: "क्या आप सभी अप्लायंस ब्रांड रिपेयर करते हैं?",
          answer: "हां. वेबसाइट मल्टी-ब्रांड सर्विस के लिए बनाई गई है और ब्रांड लिस्ट बदली जा सकती है.",
        },
        {
          question: "क्या आज ही रिपेयर बुक हो सकता है?",
          answer: "हां. डिजाइन में आज ही स्लॉट दिखाया गया है और इसे फोन, व्हाट्सऐप या बुकिंग सिस्टम से जोड़ा जा सकता है.",
        },
        {
          question: "क्या रिपेयर से पहले अनुमान मिलता है?",
          answer: "कंटेंट पारदर्शी जांच पर आधारित है: पहले निरीक्षण, फिर समस्या समझाना, फिर अनुमान.",
        },
        {
          question: "कौन-कौन से अप्लायंस शामिल हैं?",
          answer: "AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर सभी शामिल हैं.",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क",
      title: "बिना लंबी बातचीत के रिपेयर सपोर्ट बुक करें.",
      body: "अप्लायंस, समस्या और पसंदीदा विजिट समय शेयर करें. बाद में इसे असली फोन नंबर, व्हाट्सऐप या बुकिंग बैकेंड से जोड़ा जा सकता है.",
      hours: "हर दिन खुला, सुबह 8:00 से रात 9:00 तक",
    },
    form: {
      name: "पूरा नाम",
      namePlaceholder: "आपका नाम",
      phone: "फोन नंबर",
      appliance: "अप्लायंस",
      select: "सर्विस चुनें",
      details: "समस्या की जानकारी",
      detailsPlaceholder: "बताएं क्या काम नहीं कर रहा",
      submit: "विजिट रिक्वेस्ट करें",
      status: "रिक्वेस्ट नोट हो गई. दुकान की डिटेल तैयार होने पर असली बुकिंग या व्हाट्सऐप लिंक जोड़ें.",
    },
    footer: {
      serviceLinks: ["AC और कूलिंग", "किचन अप्लायंस", "लॉन्ड्री अप्लायंस"],
      company: "कंपनी",
      services: "सर्विस",
      bookNow: "अभी बुक करें",
      description: "AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर.",
    },
  },
} satisfies Record<Language, unknown>;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const t = copy[language];

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="site-header">
        <div className="header-top">
          <span>{t.topLine}</span>
          <div className="header-top-right">
            <label className="language-select">
              <span>Lang</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                aria-label="Language selection"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
              </select>
            </label>
            <div className="header-top-links">
              <a href="tel:+919217558485">+91 92175 58485</a>
              <span>{t.open}</span>
              <span>{t.sameDay}</span>
            </div>
          </div>
        </div>
        <div className="header-main">
          <a className="brand-mark" href="#home" aria-label="AstraFix home">
            <span>AF</span>
            <strong>AstraFix</strong>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#home">{t.nav.home}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#process">{t.nav.process}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#reviews">{t.nav.reviews}</a>
            <a href="#brands">{t.nav.brands}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="header-actions">
            <a className="header-whatsapp" href="https://wa.me/919217558485" target="_blank" rel="noreferrer">
              {t.whatsapp}
            </a>
            <a className="header-call" href="tel:+919217558485">
              {t.callNow}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <Image
            className="hero-image"
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=85"
            alt="Technician preparing professional appliance repair tools"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-overlay" />
          <div className="section-inner hero-content">
            <div className="hero-copy-area">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1>{t.hero.title}</h1>
              <p className="hero-copy">{t.hero.body}</p>
              <div className="hero-actions">
                <a className="primary-button" href="#contact">
                  {t.hero.primary}
                </a>
                <a className="secondary-button" href="#services">
                  {t.hero.secondary}
                </a>
              </div>
            </div>
            <aside className="hero-service-panel">
              <span>{t.heroPanel.label}</span>
              <h2>{t.heroPanel.title}</h2>
              <ul>
                {t.heroPanel.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
            <div className="hero-stats" aria-label="AstraFix service stats">
              {t.heroStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Service highlights">
          <div className="section-inner trust-grid">
            {t.highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="logo-marquee-section" aria-label="Trusted service network">
          <div className="logo-marquee">
            <div className="logo-marquee-track" aria-hidden="true">
              {[...marqueeLogos, ...marqueeLogos].map((logo, index) => (
                <span className="marquee-logo" key={`${logo}-${index}`}>
                  <span className="marquee-mark">{logo.slice(0, 1)}</span>
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-inner">
            <div className="section-heading">
              <p className="eyebrow">{t.servicesHeading.eyebrow}</p>
              <h2>{t.servicesHeading.title}</h2>
              <p>{t.servicesHeading.body}</p>
            </div>

            <div className="services-grid">
              {t.services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-image">
                    <Image
                      src={service.image}
                      alt={`${service.title} service`}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                  </div>
                  <div className="service-content">
                    <span>{service.accent}</span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <a href="#contact">
                      {t.servicesHeading.book} {service.title}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="section-inner process-layout">
            <div className="process-intro">
              <p className="eyebrow">{t.process.eyebrow}</p>
              <h2>{t.process.title}</h2>
              <p>{t.process.body}</p>
            </div>
            <div className="process-grid">
              {t.process.steps.map((step, index) => (
                <article className="process-card" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-inner about-grid">
            <div>
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.title}</h2>
              <p>{t.about.body}</p>
              <div className="about-points">
                {t.about.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
            </div>
            <div className="about-photo">
              <Image
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=85"
                alt="Professional technician reviewing appliance repair checklist"
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </div>
          </div>
        </section>

        <section className="service-banner">
          <div className="section-inner service-banner-inner">
            <div>
              <p className="eyebrow">{t.banner.eyebrow}</p>
              <h2>{t.banner.title}</h2>
            </div>
            <a className="primary-button" href="#contact">
              {t.banner.cta}
            </a>
          </div>
        </section>

        <section className="section reviews-section" id="reviews">
          <div className="section-inner">
            <div className="section-heading">
              <p className="eyebrow">{t.reviews.eyebrow}</p>
              <h2>{t.reviews.title}</h2>
              <p>{t.reviews.body}</p>
            </div>
            <div className="reviews-grid">
              {t.reviews.items.map((review) => (
                <article className="review-card" key={review.name}>
                  <span>{review.tag}</span>
                  <p>{review.text}</p>
                  <strong>{review.name}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section brand-section" id="brands">
          <div className="section-inner brand-grid">
            <div className="section-heading compact">
              <p className="eyebrow">{t.brands.eyebrow}</p>
              <h2>{t.brands.title}</h2>
              <p>{t.brands.body}</p>
            </div>
            <div className="brand-list" aria-label="Supported brands">
              {brands.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-inner faq-layout">
            <div>
              <p className="eyebrow">{t.faq.eyebrow}</p>
              <h2>{t.faq.title}</h2>
            </div>
            <div className="faq-list">
              {t.faq.items.map((faq) => (
                <article className="faq-item" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-inner contact-grid">
            <div>
              <div className="contact-copy">
                <p className="eyebrow">{t.contact.eyebrow}</p>
                <h2>{t.contact.title}</h2>
                <p>{t.contact.body}</p>
                <div className="contact-lines">
                  <a href="tel:+919217558485">+91 92175 58485</a>
                  <a href="mailto:hello@astrafix.example">hello@astrafix.example</a>
                  <span>27, 27, Gali No. 11, A-2 Block, Sant Nagar, Burari, New Delhi, Delhi, 110084</span>
                </div>
              </div>
              <div className="contact-map">
                <iframe
                  title="AstraFix location"
                  src="https://www.google.com/maps?q=27,+27,+Gali+No.+11,+A-2+Block,+Sant+Nagar,+Burari,+New+Delhi,+Delhi,+110084&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  className="map-link"
                  href="https://maps.google.com/?q=27,+27,+Gali+No.+11,+A-2+Block,+Sant+Nagar,+Burari,+New+Delhi,+Delhi,+110084"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <label>
                {t.form.name}
                <input name="name" placeholder={t.form.namePlaceholder} type="text" />
              </label>
              <label>
                {t.form.phone}
                <input name="phone" placeholder="+91" type="tel" />
              </label>
              <label>
                {t.form.appliance}
                <select name="appliance" defaultValue="">
                  <option value="" disabled>
                    {t.form.select}
                  </option>
                  {t.services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label>
                {t.form.details}
                <textarea
                  name="message"
                  placeholder={t.form.detailsPlaceholder}
                  rows={4}
                />
              </label>
              <button type="submit">{t.form.submit}</button>
              {isSubmitted ? (
                <p className="form-status" role="status">
                  {t.form.status}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-grid">
          <div>
            <strong>AstraFix Home Services</strong>
            <p>{t.footer.description}</p>
          </div>
          <div>
            <span>{t.footer.services}</span>
            {t.footer.serviceLinks.map((link) => (
              <a href="#services" key={link}>
                {link}
              </a>
            ))}
          </div>
          <div>
            <span>{t.footer.company}</span>
            <a href="#about">{t.nav.about}</a>
            <a href="#reviews">{t.nav.reviews}</a>
            <a href="#contact">{t.nav.contact}</a>
          </div>
          <div>
            <span>{t.footer.bookNow}</span>
            <a href="tel:+919217558485">+91 92175 58485</a>
            <a href="mailto:hello@astrafix.example">hello@astrafix.example</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-top">
            <div className="footer-bottom-icon" aria-hidden="true">
              <span>🔧</span>
            </div>
            <p>Repair is noble</p>
          </div>
          <p className="footer-bottom-copy">
            Served in 2025 — powered by{' '}
            <a href="https://skillupx.online" target="_blank" rel="noreferrer">
              skillupx.online
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

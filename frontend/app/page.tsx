"use client";

import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import MobileActionBar from "./mobile-action-bar";
import { servicePages } from "./service-data";
import ServiceAreaList from "./service-area-list";
import { siteConfig, whatsappUrl } from "./site-config";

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

const locationSignals = [
  "Burari · Delhi 110084",
  "Sant Nagar · Burari, Delhi",
  "Doorstep appliance service",
  "Call to confirm your Delhi PIN code",
];

const copy = {
  en: {
    topLine: "Doorstep appliance repair from Burari for homes, shops, and offices across Delhi",
    open: "Open 8 AM to 9 PM",
    sameDay: "Slots subject to availability",
    nav: {
      home: "Home",
      services: "Services",
      process: "Process",
      about: "About",
      reviews: "Why us",
      brands: "Brands",
      contact: "Contact",
    },
    whatsapp: "WhatsApp",
    callNow: "Call now",
    hero: {
      eyebrow: "Delhi doorstep appliance care",
      title: "AC & home appliance repair in Delhi.",
      body: "Based in Burari, Utkarsh Services helps Delhi homes and businesses book diagnosis and repair for ACs, fridges, geysers, washing machines, and microwaves.",
      primary: "Book on WhatsApp",
      secondary: "View services",
    },
    heroPanel: {
      label: "Delhi Repair Desk",
      title: "Fast visit. Clear estimate. Neat repair.",
      items: [
        "Fault diagnosis at your doorstep",
        "Estimate explained before repair",
        "Final appliance performance check",
      ],
    },
    heroStats: [
      { value: "5", label: "Appliance service categories" },
      { value: "7 days", label: "Open 8 AM to 9 PM" },
      { value: "Delhi", label: "Doorstep booking coverage" },
    ],
    highlights: [
      "Based in Sant Nagar, Burari",
      "Multi-brand fault diagnosis",
      "Estimate shared before work",
      "Call or WhatsApp to confirm a slot",
    ],
    servicesHeading: {
      eyebrow: "Services",
      title: "Delhi repair support for every essential appliance.",
      body: "Book clear diagnosis and careful repair support for homes, rental flats, shops, offices, and small businesses across Delhi.",
      book: "Book",
      details: "View details",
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
      eyebrow: "About Utkarsh Services",
      title: "Built for homes that want repair work done properly.",
      body: "Utkarsh Services is a premium appliance repair brand focused on punctual visits, honest inspection, careful workmanship, and respectful service inside every home.",
      points: ["Clear diagnosis", "Estimate before work", "Parts guidance", "Post-service checks"],
    },
    banner: {
      eyebrow: "Book a Delhi visit",
      title: "Tell us the appliance, problem, and your Delhi locality.",
      cta: "Check visit availability",
    },
    reviews: {
      eyebrow: "Why Utkarsh Services",
      title: "A clear repair process from booking to final check.",
      body: "Every request starts with the appliance details and your Delhi locality, so the visit can be confirmed before anyone travels.",
      items: [
        {
          name: "Clear communication",
          text: "Share the model and symptoms first. The fault and proposed work are explained before the repair begins.",
          tag: "Before repair",
        },
        {
          name: "Careful diagnosis",
          text: "The appliance is checked for the actual cause instead of jumping directly to a parts replacement.",
          tag: "During inspection",
        },
        {
          name: "Final performance check",
          text: "Cooling, heating, drainage, leaks, noise, or power are checked as relevant before the visit is closed.",
          tag: "After service",
        },
      ],
    },
    brands: {
      eyebrow: "Brands",
      title: "Service support for leading appliance brands.",
      body: "Multi-brand diagnosis is available for common appliance models. Share the brand and model number to confirm service and parts availability. Utkarsh Services is an independent repair provider.",
    },
    serviceArea: {
      eyebrow: "Delhi service area",
      title: "Appliance repair from Burari across Delhi.",
      body: "Utkarsh Services is based in Sant Nagar, Burari. Doorstep bookings are accepted across Delhi subject to locality and slot availability. Send your PIN code on WhatsApp for a quick confirmation.",
      locationLabel: "Business location",
      coverageLabel: "Booking coverage",
      coverage: "Bookings are currently accepted in these Delhi localities, subject to slot and technician availability:",
      directions: "Get directions",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Answers customers usually need before booking.",
      items: [
        {
          question: "Do you repair all appliance brands?",
          answer:
            "We accept service requests for many common appliance brands. Share the exact brand and model number so support and parts availability can be confirmed.",
        },
        {
          question: "Can customers book same-day repair?",
          answer:
            "Same-day slots may be available depending on your Delhi locality, the appliance, and technician availability. Call or WhatsApp to confirm the earliest visit.",
        },
        {
          question: "Is the service estimate shown before repair?",
          answer:
            "Yes. The appliance is inspected first, the likely issue is explained, and the estimate is shared before repair work proceeds.",
        },
        {
          question: "Which appliances are included?",
          answer:
            "You can request AC, refrigerator, geyser, washing machine, and microwave repair in Delhi.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Book repair support without the back-and-forth.",
      body: "Share the appliance, issue, Delhi locality or PIN code, and preferred visit time. The form opens WhatsApp with your details so the slot can be confirmed directly.",
      hours: "Open daily, 8:00 AM to 9:00 PM",
    },
    form: {
      name: "Full name",
      namePlaceholder: "Your name",
      phone: "Phone number",
      appliance: "Appliance",
      select: "Select service",
      area: "Delhi locality or PIN code",
      areaPlaceholder: "Example: Burari, 110084",
      details: "Issue details",
      detailsPlaceholder: "Tell us what is not working",
      submit: "Continue on WhatsApp",
      note: "Your details are not stored on this website. They are added to a WhatsApp message for you to review before sending.",
      status: "WhatsApp opened with your booking details. Review the message and tap send to request the visit.",
    },
    footer: {
      serviceLinks: ["AC and cooling", "Kitchen appliances", "Laundry appliances"],
      company: "Company",
      services: "Services",
      bookNow: "Book now",
      description: "Doorstep AC, fridge, geyser, washing machine, and microwave repair in Delhi.",
    },
  },
  hi: {
    topLine: "बुराड़ी से पूरे दिल्ली में घर, दुकान और ऑफिस के लिए डोरस्टेप अप्लायंस रिपेयर",
    open: "सुबह 8 बजे से रात 9 बजे तक",
    sameDay: "स्लॉट उपलब्धता के अनुसार",
    nav: {
      home: "होम",
      services: "सर्विस",
      process: "प्रक्रिया",
      about: "हमारे बारे में",
      reviews: "हमें क्यों चुनें",
      brands: "ब्रांड",
      contact: "संपर्क",
    },
    whatsapp: "व्हाट्सऐप",
    callNow: "कॉल करें",
    hero: {
      eyebrow: "दिल्ली डोरस्टेप अप्लायंस केयर",
      title: "दिल्ली में AC और होम अप्लायंस रिपेयर.",
      body: "बुराड़ी स्थित Utkarsh Services दिल्ली के घरों और बिजनेस के लिए AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव की जांच और रिपेयर बुकिंग देता है.",
      primary: "व्हाट्सऐप पर बुक करें",
      secondary: "सर्विस देखें",
    },
    heroPanel: {
      label: "दिल्ली रिपेयर डेस्क",
      title: "तेज विजिट. साफ अनुमान. बेहतर रिपेयर.",
      items: ["घर पर खराबी की जांच", "रिपेयर से पहले अनुमान", "अंतिम परफॉर्मेंस चेक"],
    },
    heroStats: [
      { value: "5", label: "अप्लायंस सर्विस कैटेगरी" },
      { value: "7 दिन", label: "सुबह 8 से रात 9 बजे" },
      { value: "दिल्ली", label: "डोरस्टेप बुकिंग कवरेज" },
    ],
    highlights: [
      "संत नगर, बुराड़ी, दिल्ली में स्थित",
      "मल्टी-ब्रांड खराबी की जांच",
      "काम से पहले अनुमान",
      "स्लॉट के लिए कॉल या व्हाट्सऐप",
    ],
    servicesHeading: {
      eyebrow: "सर्विस",
      title: "हर जरूरी अप्लायंस के लिए दिल्ली रिपेयर सपोर्ट.",
      body: "दिल्ली के घर, किराये के फ्लैट, दुकान, ऑफिस और छोटे बिजनेस के लिए साफ जांच और सावधानी से रिपेयर सपोर्ट बुक करें.",
      book: "बुक करें",
      details: "पूरी जानकारी",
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
      eyebrow: "Utkarsh Services के बारे में",
      title: "उन घरों के लिए जो रिपेयर काम सही तरीके से चाहते हैं.",
      body: "Utkarsh Services एक प्रीमियम अप्लायंस रिपेयर ब्रांड है जो समय पर विजिट, ईमानदार जांच, साफ काम और घर के अंदर सम्मानजनक सर्विस पर फोकस करता है.",
      points: ["साफ जांच", "काम से पहले अनुमान", "पार्ट्स गाइडेंस", "पोस्ट-सर्विस चेक"],
    },
    banner: {
      eyebrow: "दिल्ली विजिट बुक करें",
      title: "अप्लायंस, समस्या और अपनी दिल्ली लोकेशन बताएं.",
      cta: "विजिट उपलब्धता जांचें",
    },
    reviews: {
      eyebrow: "Utkarsh Services क्यों चुनें",
      title: "बुकिंग से अंतिम जांच तक साफ रिपेयर प्रक्रिया.",
      body: "हर रिक्वेस्ट में पहले अप्लायंस की जानकारी और दिल्ली लोकेशन ली जाती है, ताकि विजिट से पहले स्लॉट कन्फर्म हो सके.",
      items: [
        {
          name: "साफ बातचीत",
          text: "पहले मॉडल और समस्या शेयर करें. रिपेयर शुरू होने से पहले खराबी और जरूरी काम समझाया जाता है.",
          tag: "रिपेयर से पहले",
        },
        {
          name: "सावधानी से जांच",
          text: "सीधे पार्ट बदलने के बजाय अप्लायंस में खराबी का असली कारण जांचा जाता है.",
          tag: "जांच के दौरान",
        },
        {
          name: "अंतिम परफॉर्मेंस चेक",
          text: "सर्विस बंद करने से पहले जरूरत के अनुसार कूलिंग, हीटिंग, ड्रेनेज, लीकेज, आवाज या पावर जांची जाती है.",
          tag: "सर्विस के बाद",
        },
      ],
    },
    brands: {
      eyebrow: "ब्रांड",
      title: "लीडिंग अप्लायंस ब्रांड्स के लिए सर्विस सपोर्ट.",
      body: "सामान्य अप्लायंस मॉडल के लिए मल्टी-ब्रांड जांच उपलब्ध है. सर्विस और पार्ट्स उपलब्धता कन्फर्म करने के लिए ब्रांड और मॉडल नंबर शेयर करें. Utkarsh Services एक स्वतंत्र रिपेयर प्रदाता है.",
    },
    serviceArea: {
      eyebrow: "दिल्ली सर्विस एरिया",
      title: "बुराड़ी से पूरे दिल्ली में अप्लायंस रिपेयर.",
      body: "Utkarsh Services संत नगर, बुराड़ी में स्थित है. दिल्ली में डोरस्टेप बुकिंग लोकेशन और स्लॉट उपलब्धता के अनुसार ली जाती है. जल्दी कन्फर्मेशन के लिए व्हाट्सऐप पर पिन कोड भेजें.",
      locationLabel: "बिजनेस लोकेशन",
      coverageLabel: "बुकिंग कवरेज",
      coverage: "इन दिल्ली लोकेशन में स्लॉट और टेक्नीशियन उपलब्धता के अनुसार बुकिंग ली जाती है:",
      directions: "दिशा-निर्देश देखें",
    },
    faq: {
      eyebrow: "FAQ",
      title: "बुकिंग से पहले ग्राहकों के सामान्य सवाल.",
      items: [
        {
          question: "क्या आप सभी अप्लायंस ब्रांड रिपेयर करते हैं?",
          answer: "कई सामान्य अप्लायंस ब्रांड के लिए सर्विस रिक्वेस्ट ली जाती है. सपोर्ट और पार्ट्स उपलब्धता कन्फर्म करने के लिए सही ब्रांड और मॉडल नंबर शेयर करें.",
        },
        {
          question: "क्या आज ही रिपेयर बुक हो सकता है?",
          answer: "आज का स्लॉट आपकी दिल्ली लोकेशन, अप्लायंस और टेक्नीशियन उपलब्धता पर निर्भर है. सबसे जल्दी विजिट कन्फर्म करने के लिए कॉल या व्हाट्सऐप करें.",
        },
        {
          question: "क्या रिपेयर से पहले अनुमान मिलता है?",
          answer: "हां. पहले अप्लायंस की जांच होती है, फिर संभावित समस्या समझाकर रिपेयर से पहले अनुमान शेयर किया जाता है.",
        },
        {
          question: "कौन-कौन से अप्लायंस शामिल हैं?",
          answer: "दिल्ली में AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर की रिक्वेस्ट कर सकते हैं.",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क",
      title: "बिना लंबी बातचीत के रिपेयर सपोर्ट बुक करें.",
      body: "अप्लायंस, समस्या, दिल्ली लोकेशन या पिन कोड और पसंदीदा समय शेयर करें. फॉर्म आपकी जानकारी के साथ व्हाट्सऐप खोलता है ताकि स्लॉट सीधे कन्फर्म हो सके.",
      hours: "हर दिन खुला, सुबह 8:00 से रात 9:00 तक",
    },
    form: {
      name: "पूरा नाम",
      namePlaceholder: "आपका नाम",
      phone: "फोन नंबर",
      appliance: "अप्लायंस",
      select: "सर्विस चुनें",
      area: "दिल्ली लोकेशन या पिन कोड",
      areaPlaceholder: "उदाहरण: बुराड़ी, 110084",
      details: "समस्या की जानकारी",
      detailsPlaceholder: "बताएं क्या काम नहीं कर रहा",
      submit: "व्हाट्सऐप पर आगे बढ़ें",
      note: "आपकी जानकारी इस वेबसाइट पर सेव नहीं होती. इसे व्हाट्सऐप मैसेज में जोड़ा जाता है, जिसे भेजने से पहले आप देख सकते हैं.",
      status: "आपकी बुकिंग जानकारी के साथ व्हाट्सऐप खुल गया है. विजिट रिक्वेस्ट करने के लिए मैसेज देखकर भेजें.",
    },
    footer: {
      serviceLinks: ["AC और कूलिंग", "किचन अप्लायंस", "लॉन्ड्री अप्लायंस"],
      company: "कंपनी",
      services: "सर्विस",
      bookNow: "अभी बुक करें",
      description: "दिल्ली में डोरस्टेप AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर.",
    },
  },
} satisfies Record<Language, unknown>;

const homeJsonLd = {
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

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const t = copy[language];

  useEffect(() => {
    function closeMenuOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", closeMenuOnEscape);
    return () => window.removeEventListener("keydown", closeMenuOnEscape);
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      firstMenuLinkRef.current?.focus();
    }
  }, [isMenuOpen]);

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const appliance = String(formData.get("appliance") ?? "").trim();
    const area = String(formData.get("area") ?? "").trim();
    const issue = String(formData.get("message") ?? "").trim();
    const message =
      language === "hi"
        ? [
            "नमस्ते Utkarsh Services, मुझे दिल्ली में अप्लायंस रिपेयर विजिट बुक करनी है.",
            `नाम: ${name}`,
            `फोन: ${phone}`,
            `अप्लायंस: ${appliance}`,
            `दिल्ली लोकेशन / पिन: ${area}`,
            `समस्या: ${issue}`,
          ].join("\n")
        : [
            "Hello Utkarsh Services, I would like to book an appliance repair visit in Delhi.",
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Appliance: ${appliance}`,
            `Delhi locality / PIN: ${area}`,
            `Issue: ${issue}`,
          ].join("\n");

    setIsSubmitted(true);
    window.open(
      `${whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function changeLanguage(nextLanguage: Language) {
    if (nextLanguage === "hi") {
      window.location.assign("/hi");
      return;
    }

    setLanguage(nextLanguage);
    setSelectedService("");
    setIsSubmitted(false);
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main-content">
        {language === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to main content"}
      </a>
      <header className={`site-header${isMenuOpen ? " menu-open" : ""}`}>
        <div className="header-top">
          <span>{t.topLine}</span>
          <div className="header-top-right">
            <label className="language-select">
              <span>Lang</span>
              <select
                value={language}
                onChange={(event) => changeLanguage(event.target.value as Language)}
                aria-label="Language selection"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
              </select>
            </label>
            <div className="header-top-links">
              <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
              <span>{t.open}</span>
              <span>{t.sameDay}</span>
            </div>
          </div>
        </div>
        <div className="header-main">
          <a
            className="brand-mark"
            href="#home"
            aria-label="Utkarsh Services home"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="brand-monogram">US</span>
            <span className="brand-copy">
              <strong>Utkarsh Services</strong>
              <small>Delhi appliance care</small>
            </span>
          </a>
          <nav
            className={`main-nav${isMenuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a
              href="#home"
              ref={firstMenuLinkRef}
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.home}
            </a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>{t.nav.services}</a>
            <a href="#process" onClick={() => setIsMenuOpen(false)}>{t.nav.process}</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>{t.nav.about}</a>
            <a href="#why-us" onClick={() => setIsMenuOpen(false)}>{t.nav.reviews}</a>
            <a href="#brands" onClick={() => setIsMenuOpen(false)}>{t.nav.brands}</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>{t.nav.contact}</a>
            <Link className="mobile-nav-only" href="/hi" onClick={() => setIsMenuOpen(false)}>
              हिन्दी
            </Link>
            <a
              className="mobile-nav-only mobile-nav-whatsapp"
              href={`${whatsappUrl}?text=${encodeURIComponent("Hello Utkarsh Services, I need appliance repair in Delhi.")}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.whatsapp}
            </a>
          </nav>
          <div className="header-actions">
            <a
              className="header-whatsapp"
              href={`${whatsappUrl}?text=${encodeURIComponent("Hello Utkarsh Services, I need appliance repair in Delhi.")}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.whatsapp}
            </a>
            <a className="header-call" href={`tel:${siteConfig.phoneE164}`}>
              {t.callNow}
            </a>
            <button
              className={`menu-toggle${isMenuOpen ? " is-open" : ""}`}
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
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
                <a
                  className="primary-button"
                  href={`${whatsappUrl}?text=${encodeURIComponent(
                    language === "hi"
                      ? "नमस्ते Utkarsh Services, मुझे दिल्ली में अप्लायंस रिपेयर बुक करनी है."
                      : "Hello Utkarsh Services, I need appliance repair in Delhi.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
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
            <div className="hero-stats" aria-label="Utkarsh Services service stats">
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

        <section className="location-summary-section" aria-label="Delhi service location">
          <div className="section-inner location-summary-grid">
            {locationSignals.map((signal) => (
              <span key={signal}>
                <span aria-hidden="true">✓</span>
                {signal}
              </span>
            ))}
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
              {t.services.map((service, index) => (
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
                    <div className="service-actions">
                      <a
                        href="#contact"
                        onClick={() => {
                          setSelectedService(service.title);
                          setIsSubmitted(false);
                        }}
                      >
                        {t.servicesHeading.book} {service.title}
                      </a>
                      <Link href={`/services/${servicePages[index].slug}`}>
                        {t.servicesHeading.details} →
                      </Link>
                    </div>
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

        <section className="section reviews-section" id="why-us">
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

        <section className="section local-area-section" id="service-area">
          <div className="section-inner local-area-grid">
            <div>
              <p className="eyebrow">{t.serviceArea.eyebrow}</p>
              <h2>{t.serviceArea.title}</h2>
              <p>{t.serviceArea.body}</p>
              <div className="local-service-links" aria-label="Delhi appliance repair services">
                {servicePages.map((service, index) => (
                  <Link href={`/services/${service.slug}`} key={service.slug}>
                    {language === "hi"
                      ? `दिल्ली में ${t.services[index].title}`
                      : `${t.services[index].title} in Delhi`}
                  </Link>
                ))}
              </div>
            </div>
            <address className="local-address-card">
              <span>{t.serviceArea.locationLabel}</span>
              <strong>Utkarsh Services</strong>
              <p>{siteConfig.fullAddress}</p>
              <span>{t.serviceArea.coverageLabel}</span>
              <p>{t.serviceArea.coverage}</p>
              <ServiceAreaList areas={siteConfig.serviceAreas} language={language} />
              <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">
                {t.serviceArea.directions} →
              </a>
            </address>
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
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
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
                <address className="contact-lines">
                  <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
                  <span>{t.contact.hours}</span>
                  <span>{siteConfig.fullAddress}</span>
                </address>
              </div>
              <div className="contact-map">
                <iframe
                  title="Utkarsh Services location"
                  src={siteConfig.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  className="map-link"
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {language === "hi" ? "Google Maps पर देखें" : "View on Google Maps"}
                </a>
              </div>
            </div>
            <form
              className="booking-form"
              onSubmit={handleBookingSubmit}
              aria-describedby="booking-note"
            >
              <div className="form-heading">
                <span>{language === "hi" ? "व्हाट्सऐप बुकिंग" : "WhatsApp booking"}</span>
                <strong>
                  {language === "hi"
                    ? "विजिट की जानकारी भेजें"
                    : "Send your visit details"}
                </strong>
              </div>
              <label>
                {t.form.name} <span aria-hidden="true">*</span>
                <input
                  name="name"
                  placeholder={t.form.namePlaceholder}
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  required
                />
              </label>
              <label>
                {t.form.phone} <span aria-hidden="true">*</span>
                <input
                  name="phone"
                  placeholder="+91"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+() -]{10,18}"
                  title={
                    language === "hi"
                      ? "सही फोन नंबर दर्ज करें"
                      : "Enter a valid phone number"
                  }
                  required
                />
              </label>
              <label>
                {t.form.appliance} <span aria-hidden="true">*</span>
                <select
                  name="appliance"
                  value={selectedService}
                  onChange={(event) => {
                    setSelectedService(event.target.value);
                    setIsSubmitted(false);
                  }}
                  required
                >
                  <option value="" disabled>
                    {t.form.select}
                  </option>
                  {t.services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label>
                {t.form.area} <span aria-hidden="true">*</span>
                <input
                  name="area"
                  placeholder={t.form.areaPlaceholder}
                  type="text"
                  autoComplete="postal-code"
                  minLength={3}
                  required
                />
              </label>
              <label className="form-wide">
                {t.form.details} <span aria-hidden="true">*</span>
                <textarea
                  name="message"
                  placeholder={t.form.detailsPlaceholder}
                  rows={4}
                  minLength={5}
                  required
                />
              </label>
              <button type="submit">{t.form.submit}</button>
              <p className="form-note" id="booking-note">
                {t.form.note}
              </p>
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
            <strong>Utkarsh Services</strong>
            <p>{t.footer.description}</p>
          </div>
          <div>
            <span>{t.footer.services}</span>
            {servicePages.map((service, index) => (
              <Link href={`/services/${service.slug}`} key={service.slug}>
                {t.services[index].title}
              </Link>
            ))}
          </div>
          <div>
            <span>{t.footer.company}</span>
            <a href="#about">{t.nav.about}</a>
            <a href="#why-us">{t.nav.reviews}</a>
            <a href="#contact">{t.nav.contact}</a>
          </div>
          <div>
            <span>{t.footer.bookNow}</span>
            <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              {t.whatsapp}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-copy">
            © {new Date().getFullYear()} Utkarsh Services · Appliance repair in Delhi ·{" "}
            {siteConfig.fullAddress}
          </p>
        </div>
      </footer>

      <MobileActionBar language={language} />
    </>
  );
}

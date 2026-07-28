import type { Metadata } from "next";
import { hindiHomeJsonLd } from "../home-json-ld";
import HomePage from "../home-page";
import { siteConfig } from "../site-config";

export const metadata: Metadata = {
  title: "दिल्ली में होम अप्लायंस रिपेयर",
  description:
    "बुराड़ी स्थित Utkarsh Services से दिल्ली में AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव की डोरस्टेप रिपेयर बुक करें।",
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
      "बुराड़ी से दिल्ली में AC और जरूरी होम अप्लायंस की डोरस्टेप रिपेयर बुकिंग।",
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Utkarsh Services दिल्ली अप्लायंस रिपेयर",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "दिल्ली में होम अप्लायंस रिपेयर | Utkarsh Services",
    description:
      "बुराड़ी से दिल्ली में AC, फ्रिज, गीजर, वॉशिंग मशीन और माइक्रोवेव रिपेयर बुक करें।",
    images: ["/opengraph-image"],
  },
};

export default function HindiHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hindiHomeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage initialLanguage="hi" />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "./site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Appliance Repair in Delhi | Utkarsh Services",
    template: "%s | Utkarsh Services",
  },
  description:
    "Doorstep AC, fridge, geyser, washing machine, and microwave repair in Delhi. Based in Sant Nagar, Burari. Call or WhatsApp Utkarsh Services.",
  applicationName: siteConfig.name,
  category: "Appliance repair service",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "hi-IN": "/hi",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Appliance Repair in Delhi | Utkarsh Services",
    description:
      "Doorstep appliance repair across Delhi from Utkarsh Services in Burari. Book AC, fridge, geyser, washing machine, and microwave service.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Utkarsh Services appliance repair in Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Appliance Repair in Delhi | Utkarsh Services",
    description:
      "Doorstep AC and home-appliance repair in Delhi. Call or WhatsApp Utkarsh Services in Burari.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#07131f",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

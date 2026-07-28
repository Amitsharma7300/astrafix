import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Utkarsh Services – Appliance Repair Delhi",
    short_name: "Utkarsh Services",
    description:
      "Doorstep AC and home-appliance repair booking in Delhi.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f0e8",
    theme_color: "#07131f",
    lang: "en-IN",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}


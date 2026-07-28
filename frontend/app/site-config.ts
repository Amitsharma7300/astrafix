export const siteConfig = {
  name: "Utkarsh Services",
  url: "https://www.utkarshservices.online",
  phoneDisplay: "+91 92175 58485",
  phoneE164: "+919217558485",
  phoneDigits: "919217558485",
  address: {
    streetAddress: "27, 27, Gali No. 11, A-2 Block, Sant Nagar, Burari",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110084",
    addressCountry: "IN",
  },
  fullAddress:
    "27, 27, Gali No. 11, A-2 Block, Sant Nagar, Burari, New Delhi, Delhi 110084",
  openingHours: "Mo-Su 08:00-21:00",
  mapsUrl:
    "https://maps.google.com/?q=27,+27,+Gali+No.+11,+A-2+Block,+Sant+Nagar,+Burari,+New+Delhi,+Delhi,+110084",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=27,+27,+Gali+No.+11,+A-2+Block,+Sant+Nagar,+Burari,+New+Delhi,+Delhi,+110084&output=embed",
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.phoneDigits}`;

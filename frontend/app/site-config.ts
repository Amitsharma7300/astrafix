export const siteConfig = {
  name: "Utkarsh Services",
  url: "https://www.utkarshservices.online",
  phoneDisplay: "+91 92175 58485",
  phoneE164: "+919217558485",
  phoneDigits: "919217558485",
  address: {
    streetAddress: "27 27, 2, Gali Number 11A, Sant Nagar, Burari",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    postalCode: "110084",
    addressCountry: "IN",
  },
  geo: {
    latitude: 28.7385802,
    longitude: 77.1954373,
  },
  serviceAreas: [
    "Burari",
    "Sant Nagar",
    "Wazirabad",
    "Sant Nagar Main Market, Burari",
    "Nathu Pura",
    "Harit Vihar",
    "Jharoda Majara, Burari",
    "Sant Nagar West",
    "Jahangirpuri",
    "Kamal Vihar",
    "Kamalpur",
    "Salempur Majra, Burari",
    "Jharoda Dairy, Burari",
    "Milan Vihar",
  ],
  fullAddress:
    "27 27, 2, Gali Number 11A, Sant Nagar, Burari, Delhi 110084",
  openingHours: "Mo-Su 08:00-21:00",
  mapsUrl:
    "https://www.google.com/maps/place/27+27,+2,+Gali+Number+11A,+Sant+Nagar,+Burari,+Delhi,+110084/@28.7385802,77.1954373,17z/data=!3m1!4b1!4m5!3m4!1s0x390cfe20624d77f7:0x775b0317ecdaae96!8m2!3d28.7385802!4d77.1954373",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=27+27,+2,+Gali+Number+11A,+Sant+Nagar,+Burari,+Delhi,+110084&z=17&output=embed",
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.phoneDigits}`;

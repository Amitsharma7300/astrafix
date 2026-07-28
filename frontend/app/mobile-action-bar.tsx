import { siteConfig, whatsappUrl } from "./site-config";

type MobileActionBarProps = {
  language?: "en" | "hi";
};

export default function MobileActionBar({
  language = "en",
}: MobileActionBarProps) {
  const isHindi = language === "hi";
  const message = isHindi
    ? "नमस्ते Utkarsh Services, मुझे दिल्ली में अप्लायंस रिपेयर चाहिए।"
    : "Hello Utkarsh Services, I need appliance repair in Delhi.";

  return (
    <nav
      className="mobile-action-bar"
      aria-label={isHindi ? "जल्दी बुकिंग करें" : "Quick booking actions"}
    >
      <a href={`tel:${siteConfig.phoneE164}`}>
        {isHindi ? "कॉल करें" : "Call now"}
      </a>
      <a
        href={`${whatsappUrl}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noreferrer"
      >
        {isHindi ? "व्हाट्सऐप" : "WhatsApp"}
      </a>
    </nav>
  );
}

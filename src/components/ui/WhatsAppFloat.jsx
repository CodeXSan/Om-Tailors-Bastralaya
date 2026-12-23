import { MessageCircle } from "lucide-react";
import { COMMON_LABELS } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";

function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={24} />
      <span>{COMMON_LABELS.whatsapp}</span>
    </a>
  );
}

export default WhatsAppFloat;

import { MessageCircle } from "lucide-react";
import { COMPANY } from "../data/company";

export default function FloatingWhatsApp() {
  return (
    <a className="whatsapp" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle size={20} /> <span>Chat</span>
    </a>
  );
}

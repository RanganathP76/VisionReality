import { MessageCircle } from "lucide-react";
import { PHONES } from "../data/contact";

export default function FloatingWhatsApp() {
  if (!PHONES[0]) return null;
  return (
    <a href={`https://wa.me/${PHONES[0].tel.slice(1)}`} target="_blank" rel="noopener noreferrer" className="wa" aria-label="Chat on WhatsApp">
      <MessageCircle /><span>Chat</span>
    </a>
  );
}

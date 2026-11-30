import Link from "next/link";
import { MessageCircle } from "lucide-react";

const whatsappNumber = "254702107188";

const message = encodeURIComponent(
  "Hello MJ Destination Event Planners! I'd love to enquire about planning an event. Could you please share more information?",
);

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

export default function WhatsAppButton() {
  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MJ Destination Event Planners on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-4 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20BD5A] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={23} strokeWidth={2} />

      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium uppercase tracking-[0.12em] opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:opacity-100 sm:max-w-40 sm:opacity-100">
        Chat with us
      </span>
    </Link>
  );
}

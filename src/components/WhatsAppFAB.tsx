import { Phone } from "lucide-react";

export default function WhatsAppFAB() {
  return (
    <a 
      href="https://wa.me/910000000000" // Replace with actual number
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#20bd5a] transition-colors focus:ring-4 focus:ring-[#25D366]/30 hover:-translate-y-1"
      aria-label="Chat on WhatsApp"
    >
      <Phone size={24} className="fill-current" />
    </a>
  );
}

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_META } from '../data/siteContent';

interface FloatingWhatsAppProps {
  hidden?: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  hidden = false,
}) => {
  if (hidden) return null;

  return (
    <a
      href={SITE_META.whatsappFloatingHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center justify-center gap-2 bg-[#49344C] text-[#F1EAE5] border border-[#5B435E] h-12 w-12 sm:h-auto sm:w-auto sm:px-4.5 sm:py-3 rounded-full shadow-[0_12px_32px_rgba(26,16,30,0.34)] transition-all duration-300 hover:bg-[#B98291] hover:text-[#241629] hover:border-[#B98291]"
    >
      <MessageCircle className="h-5 w-5 sm:h-4.5 sm:w-4.5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-[0.82rem] font-medium whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
};

import { MessageCircle, Phone, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { institute } from '../../data/institute';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with R. Career Classes"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-[#25D366] text-white font-heading font-semibold text-sm px-4 py-3 rounded-full shadow-xl hover:bg-[#1ebe5d] hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp Enquiry</span>
      </a>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#650B0B] border-t-2 border-[#FFC107] px-3 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={institute.phoneHref}
            className="flex items-center justify-center gap-1.5 bg-white text-[#650B0B] font-heading font-bold text-xs py-2.5 rounded-full"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white font-heading font-bold text-xs py-2.5 rounded-full"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/admission"
            className="flex items-center justify-center gap-1.5 bg-gold-gradient text-[#4A0608] font-heading font-bold text-xs py-2.5 rounded-full"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </Link>
        </div>
      </div>
    </>
  );
}

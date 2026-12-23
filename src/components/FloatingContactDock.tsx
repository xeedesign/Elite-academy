import {Phone} from 'lucide-react';
import {SITE_CONFIG} from '../data/academyData';
import {WhatsAppIcon} from './Icons';

export function FloatingContactDock() {
  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed z-40 floating-contact-dock flex flex-col items-center gap-3 pointer-events-none"
    >
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Elite Academy on WhatsApp"
        className="pointer-events-auto w-11 h-11 md:w-[50px] md:h-[50px] lg:w-14 lg:h-14 rounded-full inline-flex items-center justify-center bg-[#25D366] text-white border border-white/25 shadow-[0_8px_24px_rgba(21,31,53,0.22)] hover:bg-[#1EBE5D] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(21,31,53,0.3)] active:scale-95 transition-all duration-200 touch-manipulation select-none cursor-pointer"
      >
        <WhatsAppIcon className="w-[22px] h-[22px] md:w-6 md:h-6 lg:w-[27px] lg:h-[27px] shrink-0" />
      </a>
      <a
        href={SITE_CONFIG.phonePrimaryHref}
        aria-label="Call Elite Academy"
        className="pointer-events-auto w-11 h-11 md:w-[50px] md:h-[50px] lg:w-14 lg:h-14 rounded-full inline-flex items-center justify-center bg-brand-navy text-brand-white border border-brand-teal/45 shadow-[0_8px_24px_rgba(21,31,53,0.22)] hover:bg-brand-teal hover:text-brand-dark-navy hover:border-brand-teal hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(21,31,53,0.3)] active:scale-95 transition-all duration-200 touch-manipulation select-none cursor-pointer"
      >
        <Phone
          className="w-[19px] h-[19px] md:w-[21px] md:h-[21px] lg:w-6 lg:h-6 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
      </a>
    </aside>
  );
}

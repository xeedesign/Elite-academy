import {ArrowUpRight, Mail} from 'lucide-react';
import {SITE_CONFIG} from '../data/academyData';
import {OrbitDecoration, WhatsAppIcon} from './Icons';
import {MagneticAnchor, MagneticLink} from './Magnetic';

interface ContactCtaSectionProps {
  heading?: string;
  subtext?: string;
}

export function ContactCtaSection({
  heading = 'Contact Elite Academy',
  subtext = SITE_CONFIG.responsePromise,
}: ContactCtaSectionProps) {
  return (
    <section className="relative bg-brand-surface text-brand-navy py-20 sm:py-28 border-t border-brand-light-grey/60 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <OrbitDecoration variant="cta" className="w-[560px] h-[560px] opacity-90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center" data-anim="reveal">
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-brand-slate mb-5">
          <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
          <span>
            {SITE_CONFIG.address} · {SITE_CONFIG.businessHours}
          </span>
        </p>

        <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.15] text-brand-navy max-w-4xl mx-auto mb-6">
          {heading}
        </h2>

        <p className="text-base sm:text-lg text-brand-slate max-w-2xl mx-auto leading-relaxed mb-10">
          {subtext}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticLink
            to="/contact-us"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal transition-colors whitespace-nowrap shadow-sm"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </MagneticLink>

          <MagneticLink
            to="/contact-us"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold border border-brand-light-grey bg-brand-white text-brand-navy rounded-md hover:bg-brand-teal-tint hover:border-brand-teal transition-colors whitespace-nowrap shadow-sm"
          >
            <Mail className="w-4 h-4 text-brand-teal" aria-hidden="true" />
            <span>Contact Us</span>
          </MagneticLink>

          <MagneticAnchor
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-brand-navy text-brand-white rounded-md hover:bg-brand-dark-navy transition-colors whitespace-nowrap shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0 text-brand-teal" />
            <span>WhatsApp Us</span>
          </MagneticAnchor>
        </div>
      </div>
    </section>
  );
}

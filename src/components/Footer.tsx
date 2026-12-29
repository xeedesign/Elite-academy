import {useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {
  BRAND_ASSETS,
  COURSE_OFFERINGS,
  IMAGE_DIMENSIONS,
  SITE_CONFIG,
} from '../data/academyData';
import {FacebookIcon, InstagramIcon, WhatsAppIcon} from './Icons';
import {getCourseAnchorPath} from '../utils/sectionNavigation';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const displayMarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = displayMarkRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        yPercent: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    }, displayMarkRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="bg-brand-dark-navy text-brand-white border-t border-brand-steel/20 pt-16 sm:pt-20 pb-3 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-brand-steel/20">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Elite Academy Home" className="inline-flex items-center cursor-pointer">
              <img
                src={BRAND_ASSETS.logo}
                alt="Elite Academy – Nurturing Aspirants"
                width={IMAGE_DIMENSIONS.logo.width}
                height={IMAGE_DIMENSIONS.logo.height}
                loading="lazy"
                decoding="async"
                className="block h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-brand-light-grey max-w-sm">
              Founded in {SITE_CONFIG.foundedYear}, empowering ACCA students and accounting
              professionals in India, UK and the Gulf with globally recognized training and UK-based
              accounting service expertise.
            </p>
            <div className="flex items-center gap-3.5 pt-1">
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Elite Academy on Facebook"
                className="inline-flex items-center justify-center w-11 h-11 p-0 shrink-0 rounded-full border border-brand-steel/35 bg-brand-navy text-brand-white hover:-translate-y-0.5 hover:bg-brand-teal hover:text-brand-dark-navy hover:border-brand-teal transition-all duration-200 cursor-pointer"
              >
                <FacebookIcon className="w-[27px] h-[27px]" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Elite Academy on Instagram"
                className="inline-flex items-center justify-center w-11 h-11 p-0 shrink-0 rounded-full border border-brand-steel/35 bg-brand-navy text-brand-white hover:-translate-y-0.5 hover:bg-brand-teal hover:text-brand-dark-navy hover:border-brand-teal transition-all duration-200 cursor-pointer"
              >
                <InstagramIcon className="w-[27px] h-[27px]" />
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Elite Academy on WhatsApp"
                className="inline-flex items-center justify-center w-11 h-11 p-0 shrink-0 rounded-full border border-brand-steel/35 bg-brand-navy text-brand-white hover:-translate-y-0.5 hover:bg-brand-teal hover:text-brand-dark-navy hover:border-brand-teal transition-all duration-200 cursor-pointer"
              >
                <WhatsAppIcon className="w-[27px] h-[27px]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-brand-steel uppercase">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-sm text-brand-light-grey">
              <li>
                <Link to="/" className="hover:text-brand-light-teal transition-colors cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  Courses &amp; Training
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/uk-accounting"
                  className="hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  UK Accounting &amp; Bookkeeping
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-brand-steel uppercase">
              Courses &amp; Software
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-brand-light-grey">
              {COURSE_OFFERINGS.map((course) => (
                <li
                  key={course.id}
                  className={course.id === 'acca-tuition' ? 'col-span-2' : ''}
                >
                  <Link
                    to={getCourseAnchorPath(course.id)}
                    className="hover:text-brand-light-teal transition-colors cursor-pointer"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-brand-steel uppercase">
              Contact Information
            </p>
            <ul className="space-y-3 text-sm text-brand-light-grey">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-teal shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-brand-teal shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-brand-light-teal transition-colors break-all cursor-pointer"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-brand-teal shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="font-mono-num hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  {SITE_CONFIG.phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Elite Academy on +91 9152223877"
                  className="inline-flex items-start gap-2.5 font-mono-num hover:text-brand-light-teal transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 mt-0.5 text-brand-teal shrink-0" />
                  <span>{SITE_CONFIG.phoneSecondary}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-brand-teal shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-3 pb-1.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-brand-muted-grey">
          <p>
            © {new Date().getFullYear()} Elite Academy – Nurturing Aspirants. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span>Mumbai, Maharashtra · India, UK &amp; the Gulf</span>
            <span className="hidden sm:inline text-brand-steel/40" aria-hidden="true">
              ·
            </span>
            <span>
              Website by{' '}
              <a
                href="https://xeedesign.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-light-grey hover:text-brand-teal underline underline-offset-4 transition-colors cursor-pointer"
              >
                Xee Design
              </a>
            </span>
          </div>
        </div>

        <div ref={displayMarkRef} className="pt-6 sm:pt-8 pb-0 overflow-hidden select-none" aria-hidden="true">
          <div className="font-display font-extrabold tracking-tighter leading-[1.0] py-[0.06em] text-[6.75vw] lg:text-[5.34rem] text-center whitespace-nowrap brand-gradient-text opacity-90">
            ELITE ACADEMY
          </div>
        </div>
      </div>
    </footer>
  );
}

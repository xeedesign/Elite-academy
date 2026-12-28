import {useEffect, useRef} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {
  ArrowUpRight,
  ChartColumn,
  CloudUpload,
  FileCheck2,
  MessageSquareText,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  IMAGE_DIMENSIONS,
  UK_PROCESS_STEPS,
  UK_SERVICES,
} from '../data/academyData';
import {usePageMetadata} from '../utils/seo';
import {useGsapPageAnimations} from '../utils/animations';
import {InternalBanner} from '../components/InternalBanner';
import {BrandLogoIcon} from '../components/Icons';
import {MagneticLink} from '../components/Magnetic';
import {ContactCtaSection} from '../components/ContactCtaSection';

export function UkAccountingPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const routeState = location.state as {section?: unknown} | null;
  const activeSection =
    (typeof routeState?.section === 'string' ? routeState.section : '') ||
    location.hash.slice(1);

  usePageMetadata({
    title: 'UK Accounting & Bookkeeping Services | Elite Academy',
    description:
      'We provide end-to-end accounting support to clients across the UK including VAT Returns, Self-Assessment Tax Returns, Year-End Accounts & Corporation Tax, Tax Planning, Payroll, and Business Advisory.',
    path: '/uk-accounting',
    breadcrumbs: [
      {name: 'Home', path: '/'},
      {name: 'UK Accounting & Bookkeeping', path: '/uk-accounting'},
    ],
    ogImage: BRAND_ASSETS.ukAdvisory,
  });

  useGsapPageAnimations(pageRef);

  useEffect(() => {
    if (location.hash) {
      navigate('/uk-accounting', {
        replace: true,
        state: {section: activeSection},
      });
      return;
    }
    if (!activeSection) return;
    const id = activeSection;
    const target = document.getElementById(id);
    if (!target) return;

    const timer = window.setTimeout(() => {
      target.scrollIntoView({
        behavior: 'smooth',
        block: id === 'uk-services' ? 'start' : 'center',
      });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [activeSection, location.hash, location.key, navigate]);

  const processIcons = [MessageSquareText, CloudUpload, ChartColumn, FileCheck2];

  return (
    <div ref={pageRef} className="w-full">
      <InternalBanner
        kicker="UK Accounting & Bookkeeping"
        headingWords={['UK', 'Accounting']}
        description="We provide end-to-end accounting support to clients across the UK."
        imageSrc={BRAND_ASSETS.ukAdvisory}
        imageAlt="UK chartered accounting consultation reviewing VAT returns, corporation tax schedules, and statutory reports"
        imageWidth={IMAGE_DIMENSIONS.editorial4x3.width}
        imageHeight={IMAGE_DIMENSIONS.editorial4x3.height}
      >
        <MagneticLink
          to="/contact-us"
          state={{course: 'UK Accounting & Bookkeeping Services'}}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors whitespace-nowrap"
        >
          <span>Enquire Now</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </MagneticLink>
      </InternalBanner>

      {/* UK Accounting Services */}
      <section
        id="uk-services"
        className="bg-brand-surface text-brand-dark-navy py-20 sm:py-28 border-b border-brand-light-grey/60 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4 mb-14" data-anim="reveal">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
              <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
              <span>Our Services</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
              UK Accounting &amp; Bookkeeping Services
            </h2>
            <p className="text-base text-brand-slate leading-relaxed">
              We provide end-to-end accounting support to clients across the UK.
            </p>
          </div>

          <div
            data-anim-group="uk-service-list"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {UK_SERVICES.map((service) => {
              const isHighlighted = activeSection === service.id;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  data-anim="stagger-item"
                  className={`scroll-mt-28 rounded-xl border p-7 sm:p-8 shadow-sm hover:shadow-md flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal ${
                    isHighlighted
                      ? 'border-brand-teal bg-brand-teal-tint/35 ring-2 ring-brand-teal/25'
                      : 'border-brand-light-grey/75 bg-brand-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-3.5 rounded-lg bg-brand-surface border border-brand-light-grey/55 text-brand-teal shrink-0">
                      <BrandLogoIcon id={service.id} className="w-7 h-7" />
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-brand-slate">
                      {service.index}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-brand-navy">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="bg-brand-white text-brand-dark-navy py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14" data-anim="reveal">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
              <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
              <span>UK Accounting &amp; Bookkeeping</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
              Our Process
            </h2>
          </div>

          <div className="relative">
            <div
              data-anim="draw-line"
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-8 right-8 h-[1px] bg-brand-teal/40"
            />
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-anim-group="process"
            >
              {UK_PROCESS_STEPS.map((step, index) => {
                const Icon = processIcons[index % 4];
                return (
                  <div
                    key={step.step}
                    data-anim="stagger-item"
                    className="relative bg-brand-surface border border-brand-light-grey/70 hover:border-brand-teal shadow-sm hover:shadow-md transition-all rounded-xl p-7 space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-brand-teal bg-brand-white font-mono-num text-sm font-semibold text-brand-navy">
                        {step.step}
                      </span>
                      <Icon className="w-5 h-5 text-brand-teal" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-brand-navy mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-brand-slate leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </div>
  );
}

import {useEffect, useRef, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {ArrowUpRight, Check} from 'lucide-react';
import {
  BRAND_ASSETS,
  COURSE_OFFERINGS,
  IMAGE_DIMENSIONS,
  UK_SERVICES,
} from '../data/academyData';
import {usePageMetadata} from '../utils/seo';
import {useGsapPageAnimations} from '../utils/animations';
import {InternalBanner} from '../components/InternalBanner';
import {BrandLogoIcon} from '../components/Icons';
import {MagneticLink} from '../components/Magnetic';
import {ContactCtaSection} from '../components/ContactCtaSection';

type CourseFilter = 'All' | 'ACCA Tuition' | 'Software Training';

export function CoursesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<CourseFilter>('All');
  const routeState = location.state as {section?: unknown} | null;
  const activeSection =
    (typeof routeState?.section === 'string' ? routeState.section : '') ||
    location.hash.slice(1);

  usePageMetadata({
    title: 'Courses | Elite Academy – ACCA Tuition & Software Training',
    description:
      'Explore ACCA Tuition – Online & Offline and Software Training in Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, Free\u00A0Agent and Iris at Elite Academy.',
    path: '/courses',
    breadcrumbs: [
      {name: 'Home', path: '/'},
      {name: 'Courses & Training', path: '/courses'},
    ],
    ogImage: BRAND_ASSETS.softwareWorkspace,
  });

  useGsapPageAnimations(pageRef, [activeFilter]);

  const accaCourse = COURSE_OFFERINGS.find((c) => c.id === 'acca-tuition');
  const softwareCourses = COURSE_OFFERINGS.filter((c) => c.category === 'Software Training');

  useEffect(() => {
    if (location.hash) {
      navigate('/courses', {replace: true, state: {section: activeSection}});
      return;
    }
    if (!activeSection) return;
    const id = activeSection;
    if (
      (id === 'acca-tuition' && activeFilter === 'Software Training') ||
      ((id === 'software-training' ||
        COURSE_OFFERINGS.some((c) => c.category === 'Software Training' && c.id === id)) &&
        activeFilter === 'ACCA Tuition') ||
      (id === 'uk-live-practical-training' && activeFilter !== 'All')
    ) {
      setActiveFilter('All');
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block:
            id === 'software-training' || id === 'uk-live-practical-training'
              ? 'start'
              : 'center',
        });
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [activeSection, activeFilter, location.hash, location.key, navigate]);

  const showAcca = activeFilter === 'All' || activeFilter === 'ACCA Tuition';
  const showSoftware = activeFilter === 'All' || activeFilter === 'Software Training';
  const showUkPractical = activeFilter === 'All';

  return (
    <div ref={pageRef} className="w-full">
      <InternalBanner
        kicker="Elite Academy"
        headingWords={['Courses', '&', 'Training']}
        description="ACCA Tuition – Online & Offline and Software Training: Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, Free&#160;Agent and Iris."
        imageSrc={BRAND_ASSETS.softwareWorkspace}
        imageAlt="Accounting software training laptop displaying cloud bookkeeping ledgers and Power BI financial dashboards"
        imageWidth={IMAGE_DIMENSIONS.landscape16x9.width}
        imageHeight={IMAGE_DIMENSIONS.landscape16x9.height}
      >
        <div
          role="tablist"
          aria-label="Filter courses"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-brand-white border border-brand-light-grey/75 rounded-lg shadow-sm"
        >
          {(['All', 'ACCA Tuition', 'Software Training'] as const).map((tab) => {
            const isSelected = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-teal text-brand-dark-navy shadow-sm'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                {tab === 'All' ? 'All Offerings' : tab}
              </button>
            );
          })}
        </div>
      </InternalBanner>

      {/* ACCA Tuition Section */}
      {showAcca && accaCourse && (
        <section className="bg-brand-surface text-brand-dark-navy py-20 sm:py-24 border-b border-brand-light-grey/60">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              id={accaCourse.id}
              data-anim="reveal"
              className={`scroll-mt-28 bg-brand-white text-brand-navy rounded-xl p-8 sm:p-12 border shadow-sm hover:shadow-md flex flex-col justify-between gap-8 transition-all duration-300 ${
                activeSection === accaCourse.id
                  ? 'border-brand-teal ring-2 ring-brand-teal/25'
                  : 'border-brand-light-grey/75 hover:border-brand-teal'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="p-3 rounded-lg border border-brand-navy/15 bg-brand-navy text-brand-teal">
                    <BrandLogoIcon id={accaCourse.id} className="w-8 h-8" />
                  </div>
                  <span className="text-xs font-medium tracking-wide text-brand-slate">
                    {accaCourse.mode}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                    {accaCourse.title}
                  </h2>
                  <p className="text-base text-brand-slate leading-relaxed">
                    Online and classroom-based tuition
                  </p>
                </div>

                {accaCourse.details && accaCourse.details.length > 0 && (
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    {accaCourse.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm text-brand-slate bg-brand-surface border border-brand-light-grey/60 rounded-lg p-4"
                      >
                        <Check
                          className="w-4 h-4 mt-0.5 text-brand-teal shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-6 border-t border-brand-light-grey/50 flex flex-wrap items-center justify-between gap-4">
                <MagneticLink
                  to="/contact-us"
                  state={{course: accaCourse.title}}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </MagneticLink>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Software Training Section */}
      {showSoftware && (
        <section
          id="software-training"
          className="bg-brand-white text-brand-dark-navy py-20 sm:py-28 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-14" data-anim="reveal">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>500+ students certified in Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, <span className="whitespace-nowrap">Free&nbsp;Agent</span> and Iris</span>
              </p>
              <div className="space-y-2.5">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                  Software Training
                </h2>
                <p className="text-base text-brand-slate leading-relaxed">
                  Practical training in Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI,{' '}
                  <span className="whitespace-nowrap">Free&nbsp;Agent</span> and Iris.
                </p>
              </div>
            </div>

            <div
              data-anim-group="software-courses"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {softwareCourses.map((course, index) => {
                const isHighlighted = activeSection === course.id;
                return (
                  <article
                    key={course.id}
                    id={course.id}
                    data-anim="stagger-item"
                    className={`group scroll-mt-28 rounded-xl border p-7 sm:p-8 shadow-sm hover:shadow-md flex flex-col justify-between gap-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal ${
                      isHighlighted
                        ? 'border-brand-teal bg-brand-teal-tint/35 ring-2 ring-brand-teal/25'
                        : 'border-brand-light-grey/75 bg-brand-white'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="h-[52px] min-w-[52px] px-2 flex items-center justify-center rounded-lg bg-brand-surface border border-brand-light-grey/55 group-hover:border-brand-teal/50 transition-colors">
                          <BrandLogoIcon id={course.id} className="w-7 h-7" />
                        </div>
                        <span className="font-mono-num text-xs font-medium text-brand-slate">
                          0{index + 1}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-medium tracking-wide text-brand-slate mb-1.5">
                          {course.category}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-brand-navy">
                          {course.title}
                        </h3>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-brand-light-grey/50">
                      <MagneticLink
                        to="/contact-us"
                        state={{course: course.title}}
                        className="w-full inline-flex items-center justify-between px-5 py-3 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </MagneticLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* UK Accounting & Bookkeeping – Live Practical Training Section */}
      {showUkPractical && (
        <section
          id="uk-live-practical-training"
          className="bg-brand-surface text-brand-dark-navy py-20 sm:py-24 border-t border-brand-light-grey/60 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              data-anim="reveal"
              className={`bg-brand-white text-brand-navy rounded-xl p-8 sm:p-12 border shadow-sm hover:shadow-md flex flex-col justify-between gap-8 transition-all duration-300 ${
                activeSection === 'uk-live-practical-training'
                  ? 'border-brand-teal ring-2 ring-brand-teal/25'
                  : 'border-brand-light-grey/75 hover:border-brand-teal'
              }`}
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
                    <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                    <span>Live Practical Training</span>
                  </p>
                  <span className="text-xs font-medium tracking-wide text-brand-slate">
                    Real-world Case Studies &amp; Job Support
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                    UK Accounting &amp; Bookkeeping – Live Practical Training
                  </h2>
                  <p className="text-base text-brand-slate leading-relaxed">
                    Hands-on live training using real-world client cases and practical case studies.
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  {UK_SERVICES.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-start gap-3 text-sm text-brand-slate bg-brand-surface border border-brand-light-grey/60 rounded-lg p-4"
                    >
                      <Check
                        className="w-4 h-4 mt-0.5 text-brand-teal shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-brand-navy block">{service.title}</span>
                        <span className="text-xs text-brand-slate">{service.summary}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-brand-light-grey/50 flex flex-wrap items-center gap-4">
                <MagneticLink
                  to="/contact-us"
                  state={{course: 'UK Accounting & Bookkeeping Services'}}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </MagneticLink>
                <Link
                  to="/uk-accounting"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-teal transition-colors"
                >
                  <span>View UK Accounting &amp; Bookkeeping Services</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <ContactCtaSection />
    </div>
  );
}

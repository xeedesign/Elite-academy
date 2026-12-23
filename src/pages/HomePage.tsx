import {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Quote,
  UserCheck,
} from 'lucide-react';
import {
  ACADEMY_HIGHLIGHTS,
  ACCA_INFO,
  BRAND_ASSETS,
  COURSE_OFFERINGS,
  HERO_CONTENT,
  IMAGE_DIMENSIONS,
  TESTIMONIALS,
} from '../data/academyData';
import {usePageMetadata} from '../utils/seo';
import {useGsapPageAnimations} from '../utils/animations';
import {BrandLogoIcon, OrbitDecoration} from '../components/Icons';
import {MagneticLink} from '../components/Magnetic';
import {SafeImage} from '../components/SafeImage';
import {ContactCtaSection} from '../components/ContactCtaSection';

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  usePageMetadata({
    title: 'Elite Academy – Nurturing Aspirants | ACCA & Global Accounting',
    description:
      'Start your career in finance with ACCA. Empowering ACCA students and accounting professionals in India, UK and the Gulf with globally recognized training and UK-based accounting service expertise.',
    path: '/',
    breadcrumbs: [{name: 'Home', path: '/'}],
    ogImage: BRAND_ASSETS.heroFinanceStudents,
  });

  useGsapPageAnimations(pageRef);

  const headingWords = HERO_CONTENT.heading.split(' ');
  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div ref={pageRef} className="w-full">
      {/* Hero Section */}
      <section className="relative brand-home-hero-gradient text-brand-navy border-b border-brand-light-grey/60 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 overflow-hidden">
        <div className="absolute -top-12 -right-20 sm:right-6 w-[360px] sm:w-[460px] h-[360px] sm:h-[460px] pointer-events-none opacity-85">
          <OrbitDecoration variant="hero" className="w-full h-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p
                data-anim="hero-item"
                className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-brand-navy/85"
              >
                {HERO_CONTENT.kicker}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.15] text-brand-navy max-w-2xl">
                {headingWords.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="inline-block overflow-hidden pt-[0.06em] -mt-[0.06em] pb-[0.22em] -mb-[0.22em] pr-[0.04em] mr-[0.22em] align-bottom"
                  >
                    <span
                      data-anim="hero-word"
                      className={`inline-block ${word === 'ACCA' ? 'text-[#E60000]' : ''}`}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>

              <p
                data-anim="hero-item"
                className="text-base sm:text-lg text-brand-navy/90 leading-relaxed max-w-xl"
              >
                {HERO_CONTENT.description}
              </p>

              <div data-anim="hero-item" className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticLink
                  to="/courses-and-training"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </MagneticLink>
                <MagneticLink
                  to="/contact-us"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold border border-brand-light-grey bg-brand-white text-brand-navy rounded-md hover:bg-brand-teal-tint hover:border-brand-teal shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 text-brand-teal" aria-hidden="true" />
                </MagneticLink>
              </div>
            </div>

            <div className="lg:col-span-5 relative" data-anim="hero-item">
              <div className="relative">
                <div className="relative rounded-xl overflow-hidden border border-brand-light-grey/70 bg-brand-surface shadow-sm">
                  <div data-anim="image-mask" className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.3]">
                    <SafeImage
                      src={BRAND_ASSETS.heroFinanceStudents}
                      alt="Indian finance professionals and ACCA aspirants collaborating with laptops and financial charts in a modern Mumbai seminar room"
                      priority
                      width={IMAGE_DIMENSIONS.editorial4x3.width}
                      height={IMAGE_DIMENSIONS.editorial4x3.height}
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="hidden sm:block absolute -bottom-6 -left-4 lg:-bottom-7 lg:-left-7 w-44 md:w-48 lg:w-56 rounded-lg overflow-hidden border-2 border-brand-white ring-1 ring-brand-light-grey/60 shadow-xl bg-brand-white">
                  <div className="aspect-[16/10]">
                    <SafeImage
                      src={BRAND_ASSETS.heroFinanceDesk}
                      alt="Senior Indian chartered accountant mentoring an Indian finance graduate with corporate financial reports"
                      loading="lazy"
                      width={IMAGE_DIMENSIONS.heroDesk.width}
                      height={IMAGE_DIMENSIONS.heroDesk.height}
                      sizes="224px"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 sm:mt-10 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-brand-navy/85">
                <span>Mumbai, Maharashtra · India, UK &amp; the Gulf</span>
                <span className="font-mono-num font-semibold text-brand-navy">Founded 2020</span>
              </div>
            </div>
          </div>

          <div
            data-anim-group="hero-pillars"
            className="mt-16 lg:mt-20 pt-8 border-t border-brand-navy/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {HERO_CONTENT.pillars.map((pillar, index) => (
              <div key={pillar} data-anim="stagger-item" className="flex items-start gap-3">
                <span className="font-mono-num text-xs font-semibold text-brand-navy pt-1">
                  0{index + 1}
                </span>
                <p className="text-sm text-brand-navy/90 leading-relaxed">{pillar}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="bg-brand-surface border-y border-brand-light-grey/60 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs sm:text-sm font-medium tracking-wider uppercase text-brand-navy">
          {[0, 1, 2].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center gap-10 shrink-0">
              <span>ACCA Tuition – Online &amp; Offline</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Xero</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>QuickBooks</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Dext</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Hubdoc</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Clear Books</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Power BI</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span className="whitespace-nowrap">Free&nbsp;Agent</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>Iris</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
              <span>UK Accounting Services: VAT Returns, Corp Tax, Self-Assessments</span>
              <span aria-hidden="true" className="text-brand-teal">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Academy Highlights */}
      <section className="bg-brand-white text-brand-dark-navy py-20 sm:py-24 border-b border-brand-light-grey/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12" data-anim="reveal">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
              <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
              <span>Elite Academy</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
              Academy Highlights
            </h2>
          </div>

          <div
            data-anim-group="highlights"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-brand-light-grey/70 rounded-xl overflow-hidden bg-brand-white shadow-sm"
          >
            {ACADEMY_HIGHLIGHTS.map((item, index) => {
              const Icon =
                item.id === 'acca-students'
                  ? GraduationCap
                  : item.id === 'software-certified'
                    ? Award
                    : item.id === 'mentoring'
                      ? UserCheck
                      : Briefcase;

              const borderClasses =
                index === 0
                  ? 'border-b sm:border-r lg:border-b-0 border-brand-light-grey/50'
                  : index === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-brand-light-grey/50'
                    : index === 2
                      ? 'border-b sm:border-b-0 sm:border-r border-brand-light-grey/50'
                      : '';

              return (
                <div
                  key={item.id}
                  data-anim="stagger-item"
                  className={`h-full p-7 sm:p-8 flex flex-col justify-start gap-6 ${borderClasses}`}
                >
                  <div className="flex items-center justify-between text-xs text-brand-slate">
                    <span className="font-mono-num">0{index + 1}</span>
                    <Icon className="w-5 h-5 text-brand-teal" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <div className="flex flex-col">
                    <div className="font-display font-extrabold text-4xl sm:text-5xl leading-none tracking-tight text-brand-navy font-mono-num mb-4 whitespace-nowrap">
                      {item.numericTarget ? (
                        <span
                          data-counter-target={item.numericTarget}
                          data-counter-suffix={item.suffix || ''}
                        >
                          {item.value}
                        </span>
                      ) : (
                        <span>{item.value}</span>
                      )}
                    </div>
                    <h3 className="font-display text-base font-semibold text-brand-navy leading-snug">
                      {item.label}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What is ACCA? */}
      <section className="bg-brand-dark-navy text-brand-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative">
              <div
                data-anim="image-mask"
                className="grid h-full min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden border border-brand-steel/25 bg-brand-navy"
              >
                <div data-anim="parallax" className="w-full h-full">
                  <SafeImage
                    src={BRAND_ASSETS.accaGlobalStudy}
                    alt="ACCA students studying international accounting texts and financial reports"
                    loading="lazy"
                    width={IMAGE_DIMENSIONS.editorial4x3.width}
                    height={IMAGE_DIMENSIONS.editorial4x3.height}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-8" data-anim="reveal">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-teal">
                  Association of Chartered Certified Accountants
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-brand-white">
                  {ACCA_INFO.heading}
                </h2>
                <p className="text-base text-brand-light-grey leading-relaxed">
                  {ACCA_INFO.paragraph}
                </p>
                <div className="pt-2">
                  <MagneticLink
                    to="/about-us"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm transition-colors whitespace-nowrap"
                  >
                    <span>About Us</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </MagneticLink>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-brand-steel/25">
                {ACCA_INFO.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono-num text-xl sm:text-2xl font-bold text-brand-light-teal">
                      {stat.value}
                    </div>
                    <div className="text-xs text-brand-steel mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCA Tuition & Software Training */}
      <section className="bg-brand-surface text-brand-dark-navy py-20 sm:py-28 border-y border-brand-light-grey/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            data-anim="reveal"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>Training Offerings</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                ACCA Tuition &amp; Software Training
              </h2>
            </div>

            <MagneticLink
              to="/courses-and-training"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-brand-navy text-brand-white rounded-md hover:bg-brand-teal hover:text-brand-dark-navy shadow-sm transition-colors whitespace-nowrap self-start md:self-auto group"
            >
              <span>View Courses</span>
              <ArrowUpRight
                className="w-4 h-4 text-brand-teal group-hover:text-brand-dark-navy transition-colors"
                aria-hidden="true"
              />
            </MagneticLink>
          </div>

          <div
            data-anim-group="courses-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {COURSE_OFFERINGS.map((course) => (
              <div
                key={course.id}
                data-anim="stagger-item"
                className={`group relative rounded-xl border bg-brand-white text-brand-navy border-brand-light-grey/75 shadow-sm hover:shadow-md hover:border-brand-teal p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6 ${
                  course.featured ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div
                      className={`h-[52px] min-w-[52px] px-2 flex items-center justify-center rounded-lg border transition-colors ${
                        course.featured
                          ? 'border-brand-navy/15 bg-brand-navy text-brand-teal'
                          : 'border-brand-light-grey/55 bg-brand-surface group-hover:border-brand-teal/50'
                      }`}
                    >
                      <BrandLogoIcon id={course.id} className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-medium tracking-wide text-brand-slate">
                      {course.mode || course.category}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-brand-navy">
                    {course.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {course.details && course.details.length > 0 && (
                    <ul className="space-y-2">
                      {course.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center gap-2 text-xs font-medium text-brand-slate"
                        >
                          <Check className="w-3.5 h-3.5 shrink-0 text-brand-teal" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-4 border-t border-brand-light-grey/50">
                    <Link
                      to={`/contact-us?course=${encodeURIComponent(course.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-teal transition-colors"
                    >
                      <span>Enquire for {course.title.split(' – ')[0]}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="bg-brand-white text-brand-dark-navy py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
            data-anim="reveal"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>Elite Academy Students</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                Student Testimonials
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-md border border-brand-light-grey/75 bg-brand-white shadow-sm flex items-center justify-center text-brand-navy hover:bg-brand-navy hover:text-brand-white hover:border-brand-navy transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-md border border-brand-light-grey/75 bg-brand-white shadow-sm flex items-center justify-center text-brand-navy hover:bg-brand-navy hover:text-brand-white hover:border-brand-navy transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-anim="reveal">
            <div className="lg:col-span-8 bg-brand-surface border border-brand-light-grey/70 rounded-xl p-8 sm:p-12 shadow-sm flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <Quote className="w-9 h-9 text-brand-teal" aria-hidden="true" />
                <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-medium leading-relaxed text-brand-navy">
                  “{currentTestimonial.quote}”
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-brand-light-grey/60">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-teal/55 shrink-0 bg-brand-white">
                  <SafeImage
                    src={currentTestimonial.image}
                    alt={`Portrait of ${currentTestimonial.name}, Elite Academy student`}
                    width={112}
                    height={112}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-brand-navy">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-xs text-brand-slate">{currentTestimonial.role}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {TESTIMONIALS.map((item, index) => {
                const isSelected = index === activeTestimonial;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonial(index)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-xl border shadow-sm transition-all duration-200 flex items-center gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-navy text-brand-white border-brand-navy'
                        : 'bg-brand-white text-brand-navy border-brand-light-grey/75 hover:border-brand-teal'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-full overflow-hidden shrink-0 border ${
                        isSelected
                          ? 'border-brand-teal bg-brand-dark-navy'
                          : 'border-brand-light-grey/70 bg-brand-surface'
                      }`}
                    >
                      <SafeImage
                        src={item.image}
                        alt={`Portrait of ${item.name}`}
                        width={88}
                        height={88}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm font-bold leading-normal truncate">{item.name}</div>
                      <div
                        className={`text-xs leading-normal truncate ${
                          isSelected ? 'text-brand-light-grey' : 'text-brand-slate'
                        }`}
                      >
                        {item.role}
                      </div>
                    </div>
                    <span
                      className={`font-mono-num text-xs ${
                        isSelected ? 'text-brand-light-teal' : 'text-brand-slate'
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </button>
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

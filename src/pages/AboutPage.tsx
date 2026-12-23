import {useRef} from 'react';
import {Award, Briefcase, GraduationCap, UserCheck} from 'lucide-react';
import {
  ABOUT_STORY,
  ACADEMY_HIGHLIGHTS,
  BRAND_ASSETS,
  FOUNDER_PROFILE,
  IMAGE_DIMENSIONS,
  MEET_MAKERS,
  ORGANIZATION_HISTORY,
} from '../data/academyData';
import {usePageMetadata} from '../utils/seo';
import {useGsapPageAnimations} from '../utils/animations';
import {InternalBanner} from '../components/InternalBanner';
import {SafeImage} from '../components/SafeImage';
import {ContactCtaSection} from '../components/ContactCtaSection';

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  usePageMetadata({
    title: 'About Us | Elite Academy – Nurturing Aspirants',
    description:
      'Founded in 2020, Elite Academy bridges the gap between academic qualifications and practical expertise in global accounting for ACCA students, finance professionals, entrepreneurs, and bookkeeping enthusiasts across India, UK and the Gulf.',
    path: '/about-us',
    breadcrumbs: [
      {name: 'Home', path: '/'},
      {name: 'About Us', path: '/about-us'},
    ],
    ogImage: BRAND_ASSETS.mentoringClassroom,
  });

  useGsapPageAnimations(pageRef);

  const achievementIcons = [GraduationCap, Award, UserCheck, Briefcase];

  return (
    <div ref={pageRef} className="w-full">
      <InternalBanner
        kicker="Elite Academy · Founded in 2020"
        headingWords={['About', 'Us']}
        description="Empowering ACCA students, finance professionals, entrepreneurs, and bookkeeping enthusiasts across India, UK and the Gulf."
        imageSrc={BRAND_ASSETS.mentoringClassroom}
        imageAlt="Accounting educator mentoring ACCA students with financial performance charts in a seminar classroom"
        imageWidth={IMAGE_DIMENSIONS.landscape16x9.width}
        imageHeight={IMAGE_DIMENSIONS.landscape16x9.height}
      />

      {/* Our Story */}
      <section className="bg-brand-surface text-brand-dark-navy py-20 sm:py-28 border-b border-brand-light-grey/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div
                data-anim="image-mask"
                className="grid h-full min-h-[320px] rounded-xl overflow-hidden border border-brand-light-grey/70 bg-brand-white shadow-sm"
              >
                <SafeImage
                  src={BRAND_ASSETS.aboutStoryCampus}
                  alt="ACCA and finance learners collaborating with laptops and accounting textbooks at Elite Academy"
                  loading="lazy"
                  width={IMAGE_DIMENSIONS.editorial4x3.width}
                  height={IMAGE_DIMENSIONS.editorial4x3.height}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6" data-anim="reveal">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>Elite Academy</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                {ABOUT_STORY.heading}
              </h2>
              <div className="space-y-4 text-base text-brand-slate leading-relaxed">
                {ABOUT_STORY.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 20)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-5 pt-4"
            data-anim-group="about-achievements"
          >
            {ACADEMY_HIGHLIGHTS.map((item, index) => {
              const Icon = achievementIcons[index % 4];
              return (
                <div
                  key={item.id}
                  data-anim="stagger-item"
                  className="h-full bg-brand-white border border-brand-light-grey/75 shadow-sm rounded-xl p-6 flex flex-col justify-start gap-4 hover:border-brand-teal hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between shrink-0">
                    <span className="font-mono-num text-xs leading-none text-brand-slate">
                      0{index + 1}
                    </span>
                    <Icon
                      className="w-5 h-5 text-brand-teal shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display text-base font-semibold text-brand-navy leading-snug">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="relative bg-brand-dark-navy text-brand-white py-20 sm:py-28 overflow-hidden">
        <div
          className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-8"
          data-anim="reveal"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-teal">
            Our Mission
          </p>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.2] text-brand-white">
            “{ABOUT_STORY.mission}”
          </h2>
          <p className="text-base sm:text-lg text-brand-light-grey max-w-2xl mx-auto leading-relaxed">
            {ABOUT_STORY.serviceAssurance}
          </p>
        </div>
      </section>

      {/* Meet the Makers */}
      <section className="bg-brand-white text-brand-dark-navy py-20 sm:py-28 border-b border-brand-light-grey/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" data-anim="reveal">
            <div className="lg:col-span-5 space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>Elite Academy</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                {MEET_MAKERS.heading}
              </h2>
              <p className="font-display text-lg font-semibold text-brand-navy/85">
                {MEET_MAKERS.subheading}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-brand-slate leading-relaxed">
              {MEET_MAKERS.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 20)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="bg-brand-surface text-brand-dark-navy py-14 sm:py-20 border-b border-brand-light-grey/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)] gap-8 md:gap-10 lg:gap-12 items-center">
            <div className="w-full max-w-[300px] sm:max-w-[320px] md:max-w-none mx-auto">
              <div
                data-anim="image-mask"
                className="relative rounded-xl overflow-hidden border border-brand-light-grey/75 bg-brand-white shadow-sm"
              >
                <div className="aspect-[4/5]">
                  <SafeImage
                    src={FOUNDER_PROFILE.image}
                    alt={`${FOUNDER_PROFILE.name} – ${FOUNDER_PROFILE.role}`}
                    loading="lazy"
                    width={IMAGE_DIMENSIONS.founder.width}
                    height={IMAGE_DIMENSIONS.founder.height}
                    sizes="(max-width: 767px) 320px, (max-width: 1023px) 260px, 340px"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-[50%_55%]"
                  />
                </div>
                <div className="px-5 py-4 bg-brand-white border-t border-brand-light-grey/50">
                  <div className="font-display text-lg font-bold text-brand-navy">
                    {FOUNDER_PROFILE.name}
                  </div>
                  <div className="text-xs font-medium text-brand-slate mt-0.5">
                    {FOUNDER_PROFILE.role}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5" data-anim="reveal">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
                <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                <span>Meet the Founder</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
                {FOUNDER_PROFILE.name} – {FOUNDER_PROFILE.role}
              </h2>
              <p className="text-sm font-medium text-brand-navy leading-relaxed border-y border-brand-light-grey/70 py-3.5">
                {FOUNDER_PROFILE.credentials}
              </p>
              <div className="space-y-4 text-base text-brand-slate leading-relaxed">
                {FOUNDER_PROFILE.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 20)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organization History */}
      <section className="bg-brand-white text-brand-dark-navy py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14" data-anim="reveal">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate mb-3">
              <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
              <span>Founded in 2020</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
              {ORGANIZATION_HISTORY.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-anim-group="history">
            {ORGANIZATION_HISTORY.paragraphs.map((paragraph, index) => (
              <div
                key={index}
                data-anim="stagger-item"
                className="rounded-xl border border-brand-light-grey/70 bg-brand-surface shadow-sm hover:border-brand-teal hover:shadow-md transition-all p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <span className="font-mono-num text-xs font-semibold text-brand-navy">
                  0{index + 1}
                </span>
                <p className="text-sm sm:text-base text-brand-slate leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </div>
  );
}

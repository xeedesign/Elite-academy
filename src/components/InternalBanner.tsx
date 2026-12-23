import type {ReactNode} from 'react';
import {OrbitDecoration} from './Icons';
import {SafeImage} from './SafeImage';

interface InternalBannerProps {
  kicker: string;
  headingWords: string[];
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  children?: ReactNode;
}

export function InternalBanner({
  kicker,
  headingWords,
  description,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  children,
}: InternalBannerProps) {
  return (
    <section className="relative brand-internal-banner text-brand-navy border-b border-brand-light-grey/60 pt-24 sm:pt-28 pb-10 sm:pb-12 lg:pb-14 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-6%] w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full bg-brand-teal/[0.07] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-24 left-[-4%] w-[280px] h-[280px] rounded-full bg-brand-steel/[0.12] blur-3xl pointer-events-none"
      />
      <div className="absolute -top-10 -right-12 sm:right-2 w-[260px] sm:w-[340px] lg:w-[380px] h-[260px] sm:h-[340px] lg:h-[380px] pointer-events-none opacity-75">
        <OrbitDecoration variant="hero" className="w-full h-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div data-anim="hero-item" className="flex items-center gap-3">
              <span aria-hidden="true" className="w-7 h-[2px] rounded-full bg-brand-teal shrink-0" />
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-slate">
                {kicker}
              </p>
            </div>

            <h1 className="font-display text-[2.25rem] sm:text-[2.75rem] lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.18] text-brand-navy">
              {headingWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden pt-[0.06em] -mt-[0.06em] pb-[0.22em] -mb-[0.22em] pr-[0.04em] mr-[0.21em] align-bottom"
                >
                  <span data-anim="hero-word" className="inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <div
              data-anim="hero-line"
              aria-hidden="true"
              className="w-14 h-[2px] rounded-full bg-gradient-to-r from-brand-teal to-brand-light-teal"
            />

            <p
              data-anim="hero-item"
              className="text-base sm:text-[1.0625rem] text-brand-slate leading-relaxed max-w-xl"
            >
              {description}
            </p>

            {children && (
              <div data-anim="hero-item" className="pt-1.5">
                {children}
              </div>
            )}
          </div>

          <div className="lg:col-span-6" data-anim="hero-item">
            <div className="relative sm:p-1.5">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute top-0 left-0 w-9 h-9 rounded-tl-2xl border-t-2 border-l-2 border-brand-teal/55 pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="hidden sm:block absolute bottom-0 right-0 w-9 h-9 rounded-br-2xl border-b-2 border-r-2 border-brand-teal/55 pointer-events-none"
              />
              <div
                data-anim="image-mask"
                className="relative rounded-2xl overflow-hidden border border-brand-light-grey/70 aspect-[16/10] sm:aspect-[16/9] bg-brand-white shadow-[0_20px_48px_-16px_rgba(44,60,91,0.18),0_4px_14px_-4px_rgba(10,197,168,0.12)] ring-1 ring-inset ring-brand-dark-navy/5"
              >
                <SafeImage
                  src={imageSrc}
                  alt={imageAlt}
                  priority
                  width={imageWidth}
                  height={imageHeight}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

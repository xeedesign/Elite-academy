import {useEffect, type DependencyList, type RefObject} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapPageAnimations(
  containerRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const container = containerRef.current;
    if (
      !container ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroWords = container.querySelectorAll('[data-anim="hero-word"]');
      if (heroWords.length > 0) {
        gsap.from(heroWords, {
          yPercent: 105,
          opacity: 0,
          duration: 0.85,
          stagger: 0.055,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroItems = container.querySelectorAll('[data-anim="hero-item"]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 24,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          delay: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroLines = container.querySelectorAll('[data-anim="hero-line"]');
      if (heroLines.length > 0) {
        gsap.from(heroLines, {
          scaleX: 0,
          opacity: 0,
          transformOrigin: 'left center',
          duration: 0.7,
          stagger: 0.08,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      container.querySelectorAll('[data-anim="image-mask"]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(10% 0% 10% 0%)',
          scale: 1.06,
          opacity: 0.25,
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      container.querySelectorAll('[data-anim-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-anim="stagger-item"]');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      container.querySelectorAll('[data-anim="reveal"]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
        container.querySelectorAll('[data-anim="parallax"]').forEach((el) => {
          gsap.to(el, {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }

      container.querySelectorAll<HTMLElement>('[data-counter-target]').forEach((el) => {
        const target = Number(el.dataset.counterTarget || 0);
        const suffix = el.dataset.counterSuffix || '';
        const counter = {val: 0};
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      container.querySelectorAll('[data-anim="draw-line"]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, container);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

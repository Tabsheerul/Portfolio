'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function SectionTransition() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const isSmall = window.innerWidth < 640;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: isSmall ? '+=80%' : '+=120%',
        pin: true,
        scrub: 1,
      }
    });

    // Phase 1: Text rises into view from bottom
    tl.fromTo('.transition-line',
      { y: isSmall ? 70 : 120, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, stagger: 0.08, ease: 'power2.out' }
    );

    // Phase 2: Text spreads apart dramatically (gentler on mobile to prevent edge clipping)
    tl.to('.transition-line', {
      letterSpacing: isSmall ? '0.07em' : '0.18em',
      opacity: 0.15,
      scale: isSmall ? 1.03 : 1.08,
      duration: 0.4,
      ease: 'none'
    }, '+=0.1');

    // Phase 3: Text exits upward
    tl.to('.transition-line', {
      y: -100,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in'
    });

    // Parallax watermark moves slower
    tl.fromTo('.transition-watermark',
      { y: 0 },
      { y: -60, duration: 1 },
      0
    );

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="transition-hero-architecture"
      className="section-transition relative h-screen flex items-center justify-center overflow-hidden z-10 px-4"
      style={{ background: '#0d0a1a' }}
    >
      {/* Watermark background text */}
      <div className="transition-watermark absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="text-[18vw] font-display font-bold uppercase leading-none whitespace-nowrap"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.04)',
          }}
        >
          TABSHEERUL
        </span>
      </div>

      {/* Foreground text */}
      <div className="relative z-10 text-center max-w-full">
        <div className="overflow-hidden">
          <span className="transition-line block font-display text-[clamp(26px,7.8vw,128px)] font-bold uppercase text-white leading-[1.08] opacity-0 sm:whitespace-nowrap">
            CODE IS <span className="font-serif italic font-normal text-purple-300">POETRY.</span>
          </span>
        </div>
        <div className="overflow-hidden mt-2">
          <span className="transition-line block font-display text-[clamp(26px,7.8vw,128px)] font-bold uppercase text-purple-400 leading-[1.08] opacity-0 sm:whitespace-nowrap">
            SYSTEMS ARE <span className="font-serif italic font-normal text-[#f0eeff]">ART.</span>
          </span>
        </div>
      </div>
    </section>
  );
}

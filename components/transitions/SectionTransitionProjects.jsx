'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function SectionTransitionProjects() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const isSmall = window.innerWidth < 768;

    if (isSmall) {
      gsap.fromTo('.transition-projects-line',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1,
      },
    });

    tl.fromTo('.transition-projects-line',
      { y: isSmall ? 80 : 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, stagger: 0.1, ease: 'none' }
    );

    tl.to('.transition-projects-line', {
      letterSpacing: isSmall ? '0.08em' : '0.2em',
      opacity: 0.1,
      scale: isSmall ? 1.03 : 1.05,
      duration: 0.4,
      ease: 'none',
    }, '+=0.1');

    tl.to('.transition-projects-line', {
      y: -80,
      opacity: 0,
      duration: 0.2,
      ease: 'none',
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="section-transition-projects h-screen flex items-center justify-center overflow-hidden relative z-10 px-4"
      style={{ background: '#140d27' }}
    >
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="text-[20vw] font-display font-bold uppercase leading-none"
          style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.03)' }}
          aria-hidden="true"
        >
          SKILLS
        </span>
      </div>

      <div className="relative z-10 text-center max-w-full" aria-hidden="true">
        <div className="overflow-hidden">
          <span className="transition-projects-line block font-display text-[clamp(34px,10vw,148px)] font-bold uppercase text-white leading-[1.0]">
            TOOLS I
          </span>
        </div>
        <div className="overflow-hidden mt-2">
          <span className="transition-projects-line block font-display text-[clamp(34px,10vw,148px)] font-bold uppercase text-purple-400 leading-[1.0]">
            BUILD <span className="font-serif italic font-normal text-purple-200">WITH</span>
          </span>
        </div>
      </div>
    </section>
  );
}

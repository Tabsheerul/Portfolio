'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ScrollRevealText from '@/components/shared/ScrollRevealText';

gsap.registerPlugin(ScrollTrigger);

// Stats data for the freelance project
const stats = [
  { raw: null, display: 'Pan-India', suffix: '', label: 'Outstation Routes', isNumeric: false },
  { raw: null, display: 'Real-Time', suffix: '', label: 'Booking Dispatch', isNumeric: false },
  { raw: null, display: 'SEO', suffix: '', label: 'Optimized', isNumeric: false },
];

function FreelanceStat({ stat }) {
  const statRef = useRef(null);

  return (
    <div ref={statRef} className="text-center">
      <div
        className="font-display text-[28px] md:text-[32px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-purple-300 to-fuchsia-400 mb-1"
        aria-label={`${stat.display} ${stat.label}`}
      >
        {stat.display}
      </div>
      <div className="text-[11px] uppercase tracking-[0.1em] text-[#666666]">
        {stat.label}
      </div>
    </div>
  );
}

export default function FreelanceImpact() {
  const sectionRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useGSAP(() => {
    if (prefersReducedMotion) return;

    // Attribution fade in
    gsap.fromTo('.freelance-attribution',
      { y: 20, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: '.freelance-attribution', start: 'top 85%' },
      }
    );

    // Stats row fade in
    gsap.fromTo('.freelance-stat',
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.freelance-stats-row', start: 'top 85%' },
      }
    );

    // Divider lines
    gsap.fromTo('.freelance-divider',
      { scaleX: 0 },
      {
        scaleX: 1, duration: 0.8, ease: 'power2.inOut',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, { scope: sectionRef, dependencies: [prefersReducedMotion] });

  return (
    <section
      id="freelance-impact"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 relative overflow-hidden"
      style={{ background: '#0d0a1a' }}
    >
      {/* Top accent line */}
      <div
        className="freelance-divider absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent origin-left"
      />

      <div className="max-w-[1000px] pc:max-w-[1180px] mx-auto px-5 sm:px-6 lg:px-12 text-center">

        {/* Caption */}
        <span className="badge-pill mb-8 inline-block">
          COMMERCIAL FREELANCE WORK
        </span>

        {/* Large quote — word-by-word reveal */}
        <ScrollRevealText
          text="Delivered a production-ready travel platform that optimized Core Web Vitals, integrated real-time maps, and drove measurable business growth for a commercial client."
          type="words"
          as="blockquote"
          className="font-display text-[clamp(22px,3.5vw,40px)] font-medium text-white leading-[1.4] mb-10"
          stagger={0.03}
          y={30}
          triggerStart="top 75%"
        />

        {/* Attribution */}
        <div className="freelance-attribution mb-12">
          <a
            href="https://hindustan-tour-and-travel.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-emerald-400 transition-colors group"
          >
            Hindustan Tour &amp; Travels
            <span className="text-xs text-white/50 group-hover:text-emerald-400 transition-colors">↗</span>
          </a>
          <p className="text-[13px] text-[#666666] uppercase tracking-[0.05em] mt-1">
            Commercial Freelance Project — Firozabad, India
          </p>
        </div>

        {/* Thin divider */}
        <div className="w-full h-[1px] bg-white/[0.06] mb-12" />

        {/* Stats row — 3-col bento pills on mobile, clean editorial columns on tablet+ */}
        <div className="freelance-stats-row grid grid-cols-1 xs:grid-cols-3 gap-4 sm:gap-8 md:gap-12 max-w-[780px] mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="freelance-stat">
              <FreelanceStat stat={stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

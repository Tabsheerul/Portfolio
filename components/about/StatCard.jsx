'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import GlassCard from '@/components/shared/GlassCard';

gsap.registerPlugin(ScrollTrigger);

export default function StatCard({ number, label, delay = 0 }) {
  const cardRef = useRef(null);
  const numberRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useGSAP(() => {
    if (!numberRef.current || !cardRef.current) return;

    // Parse number: extracts numeric part and suffix like '+' or '%'
    const numericValue = parseInt(number);
    const suffix = number.replace(/[0-9]/g, '');
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || prefersReducedMotion) {
      numberRef.current.textContent = numericValue + suffix;
      return;
    }

    const obj = { val: 0 };

    gsap.to(obj, {
      val: numericValue,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        const rounded = Math.floor(obj.val);
        numberRef.current.textContent = rounded + suffix;
      },
    });
  }, { scope: cardRef, dependencies: [number, prefersReducedMotion] });

  return (
    <div ref={cardRef} className="stat-card" style={{ '--delay': `${delay}s` }}>
      <GlassCard className="flex flex-col justify-center h-full min-h-[104px] sm:min-h-[116px] lg:min-h-[136px] p-3.5 sm:p-4 lg:p-6 text-center">
        <span
          ref={numberRef}
          className="font-display text-[30px] sm:text-[36px] lg:text-[46px] font-bold text-white mb-1 sm:mb-1.5 leading-none"
          aria-label={`${number} ${label}`}
        >
          0
        </span>
        <span className="text-[10px] sm:text-[11px] lg:text-[12px] uppercase tracking-[0.07em] sm:tracking-[0.09em] text-[#a0a0a0] font-medium leading-tight">
          {label}
        </span>
      </GlassCard>
    </div>
  );
}

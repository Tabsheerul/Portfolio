'use client';

import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import dynamic from 'next/dynamic';
import { useAppStore } from '@/lib/store';
import MagneticButton from '@/components/shared/MagneticButton';
import VenomButton from '@/components/ui/VenomButton';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { scrollToSection } from '@/lib/scroll';

const HeroBackground = dynamic(() => import('./HeroBackground'), { ssr: false });

export default function HeroSection() {
  const sectionRef = useRef(null);
  const isLoading = useAppStore((s) => s.isLoading);
  const isScrolled = useAppStore((s) => s.isScrolled);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const roleWords = ['Engineering', 'scalable', 'systems', '&', 'modern', 'web', 'architectures.'];

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Hero entrance timeline
  useGSAP(() => {
    if (isLoading) return;

    if (prefersReducedMotion) {
      gsap.set('.hero-char, .hero-role-title, .hero-cta, .scroll-indicator', { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo('.hero-char',
      { y: 45, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, stagger: 0.03, ease: 'power3.out' }
    );

    tl.fromTo('.hero-role-title',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );

    tl.fromTo('.hero-cta',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    );

    tl.fromTo('.scroll-indicator',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    );
  }, { dependencies: [isLoading, prefersReducedMotion], scope: sectionRef });

  // Scroll indicator bounce
  useGSAP(() => {
    if (prefersReducedMotion) return;
    gsap.to('.scroll-indicator-dot', {
      y: 16, duration: 1, repeat: -1, yoyo: true, ease: 'power1.inOut',
    });
  }, { scope: sectionRef });

  // Mouse physics — letters + dot have dynamic repulsion; bio words have subtle magnetic dodge
  useGSAP(() => {
    if (prefersReducedMotion || isMobile) return;

    const majorChars = sectionRef.current.querySelectorAll('.hero-char-repel');
    const subtleWords = sectionRef.current.querySelectorAll('.hero-subtle-repel');

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      // 1. Monumental name letters + punctuation dot (full dynamic repulsion)
      majorChars.forEach((char) => {
        const rect = char.getBoundingClientRect();
        const charX = rect.left + rect.width / 2;
        const charY = rect.top + rect.height / 2;
        const dx = clientX - charX;
        const dy = clientY - charY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 125;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          const angle = Math.atan2(dy, dx);
          gsap.to(char, {
            x: -Math.cos(angle) * force * 38,
            y: -Math.sin(angle) * force * 38,
            rotation: -Math.cos(angle) * force * 10,
            scale: 1 + force * 0.12,
            zIndex: 20,
            duration: 0.4,
            ease: 'power3.out'
          });
        } else if (gsap.getProperty(char, 'x') !== 0) {
          gsap.to(char, {
            x: 0, y: 0, rotation: 0, scale: 1,
            zIndex: 1,
            duration: 0.7, ease: 'elastic.out(1, 0.4)'
          });
        }
      });

      // 2. Subtle bio text words (gentle magnetic dodge, never scrambles or flies away)
      subtleWords.forEach((word) => {
        const rect = word.getBoundingClientRect();
        const wordX = rect.left + rect.width / 2;
        const wordY = rect.top + rect.height / 2;
        const dx = clientX - wordX;
        const dy = clientY - wordY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 80;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          const angle = Math.atan2(dy, dx);
          gsap.to(word, {
            x: -Math.cos(angle) * force * 12,
            y: -Math.sin(angle) * force * 8,
            rotation: -Math.cos(angle) * force * 2.5,
            scale: 1 + force * 0.04,
            zIndex: 10,
            duration: 0.35,
            ease: 'power2.out'
          });
        } else if (gsap.getProperty(word, 'x') !== 0) {
          gsap.to(word, {
            x: 0, y: 0, rotation: 0, scale: 1,
            zIndex: 1,
            duration: 0.6, ease: 'elastic.out(1, 0.5)'
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, { scope: sectionRef, dependencies: [prefersReducedMotion, isMobile] });

  // Main heading — The developer's name as the monumental headline
  const line1 = 'TABSHEERUL';
  const line2 = 'HAFEEZ';

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center"
    >
      {/* Purple particle orb background */}
      <div className="absolute inset-0 z-0">
        {!prefersReducedMotion ? (
          <HeroBackground particleCount={isMobile ? 650 : 1600} />
        ) : (
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1c1235 0%, #0d0a1a 60%)' }} />
        )}
      </div>

      {/* Ambient cosmic nebula glow */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(ellipse 85% 65% at 50% 35%, rgba(168, 85, 247, 0.12) 0%, rgba(124, 58, 237, 0.04) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Content — pure iconic editorial layout across all screen sizes */}
      <div className="relative z-10 w-full max-w-[1400px] pc:max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-14 sm:pb-12">

        {/* Hero Headline — The Developer's Name as the Monumental Centerpiece */}
        <h1 className="font-display leading-[0.90] mb-5 md:mb-8" style={{ perspective: '800px' }}>
          {/* Line 1: "TABSHEERUL" */}
          <div className="block overflow-visible mb-1">
            <span
              className="inline-block whitespace-nowrap"
              style={{
                fontFamily: 'var(--font-space-grotesk), sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(36px, 9.2vw, 128px)',
                color: '#f0eeff',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {line1.split('').map((char, i) => (
                <span key={i} className="inline-block overflow-visible relative">
                  <span className="inline-block hero-char-repel origin-center relative" style={{ willChange: 'transform' }}>
                    <span className="inline-block hero-char opacity-0">{char}</span>
                  </span>
                </span>
              ))}
            </span>
          </div>

          {/* Line 2: "HAFEEZ" */}
          <div className="block overflow-visible flex items-center gap-2.5 sm:gap-3 md:gap-4">
            <span
              className="inline-block overflow-visible whitespace-nowrap"
              style={{
                fontFamily: 'var(--font-space-grotesk), sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(36px, 9.2vw, 128px)',
                color: '#a855f7',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                textShadow: '0 0 45px rgba(168, 85, 247, 0.3)',
              }}
            >
              {line2.split('').map((char, i) => (
                <span key={i} className="inline-block overflow-visible relative">
                  <span className="inline-block hero-char-repel origin-center relative" style={{ willChange: 'transform' }}>
                    <span className="inline-block hero-char opacity-0">{char}</span>
                  </span>
                </span>
              ))}
            </span>
            <span className="inline-block overflow-visible relative">
              <span
                id="hero-dot-repel"
                className="inline-block hero-char-repel origin-center relative cursor-default p-2 -m-2"
                style={{ willChange: 'transform' }}
              >
                <span className="inline-block hero-char opacity-0">
                  <span className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-purple-400 block shadow-[0_0_18px_#a855f7]" />
                </span>
              </span>
            </span>
          </div>
        </h1>

        {/* Tagline */}
        <div className="max-w-[90vw] sm:max-w-[720px] mb-6 md:mb-8">
          <div className="hero-role-title opacity-0 text-[16px] sm:text-[19px] md:text-[23px] font-display font-medium text-white/90 tracking-tight leading-snug flex items-center flex-wrap gap-y-1">
            {roleWords.map((word, i) => (
              <span
                key={i}
                className="inline-block hero-subtle-repel relative origin-center"
                style={{ willChange: 'transform', marginRight: '0.38em' }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hero-cta opacity-0 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 mt-2">
          <VenomButton
            label="Explore My Work"
            theme="transparent"
            color="purple"
            cursor="native"
            inline={true}
            bleed={50}
            bleedY={36}
            strands={6}
            sense={180}
            reach={90}
            release={150}
            onClick={() => {
              scrollToSection('#projects-header', { offset: -80 });
            }}
          />

          <button
            className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-purple-400/50 text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.08em] font-medium text-[#f0eeff] transition-all duration-300 backdrop-blur-sm"
            data-cursor="hover"
            onClick={() => {
              scrollToSection('#contact', { offset: -80 });
            }}
          >
            Let&apos;s Connect
          </button>
        </div>
      </div>

      {/* Scroll Indicator — clean bottom cue on all sizes */}
      <div
        className="scroll-indicator opacity-0 absolute bottom-6 sm:bottom-10 left-1/2 sm:left-auto -translate-x-1/2 sm:translate-x-0 sm:right-8 md:right-12 flex flex-col items-center transition-opacity duration-500"
        style={{ opacity: isScrolled ? 0 : undefined }}
      >
        <span className="caption-mono mb-2 sm:mb-3 text-[10px]" style={{ color: '#6b5f8a' }}>SCROLL</span>
        <div className="w-[1px] h-[28px] sm:h-[40px] relative overflow-hidden rounded-full" style={{ background: 'rgba(168,85,247,0.2)' }}>
          <div className="scroll-indicator-dot absolute top-0 left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full" style={{ background: '#a855f7' }} />
        </div>
      </div>
    </section>
  );
}

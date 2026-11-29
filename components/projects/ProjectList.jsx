'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projects } from '@/lib/projectsData';
import ProjectCard from './ProjectCard';
import { useMediaQuery } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectList() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const mobileDeckRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const lastIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isMobile) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Amount to slide: total track width minus one viewport width
    const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      force3D: true,
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.abs(getScrollAmount())}`,
        pin: true,
        scrub: 0.25,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const rawIndex = self.progress * (projects.length - 1);
          const idx = Math.min(
            projects.length - 1,
            Math.max(0, Math.round(rawIndex))
          );
          if (idx !== lastIndexRef.current) {
            lastIndexRef.current = idx;
            setActiveIndex(idx);
          }
        },
      },
    });

    scrollTriggerRef.current = tween.scrollTrigger;
  }, { scope: sectionRef, dependencies: [isMobile] });

  // Desktop: Smooth click navigation to jump to a specific slide
  const scrollToProject = (targetIndex) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, targetIndex));
    const progress = clamped / (projects.length - 1);
    const targetScroll = st.start + progress * (st.end - st.start);
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  // Mobile: Scroll snap deck to target index
  const scrollMobileTo = (targetIndex) => {
    const deck = mobileDeckRef.current;
    if (!deck) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, targetIndex));
    const cardEl = deck.children[clamped];
    if (cardEl) {
      deck.scrollTo({
        left: cardEl.offsetLeft - 20,
        behavior: 'smooth',
      });
    }
    setMobileIndex(clamped);
  };

  const mobileScrollRafRef = useRef(null);

  const handleMobileDeckScroll = () => {
    if (mobileScrollRafRef.current) return;
    mobileScrollRafRef.current = requestAnimationFrame(() => {
      mobileScrollRafRef.current = null;
      const deck = mobileDeckRef.current;
      if (!deck) return;
      const children = Array.from(deck.children);
      const center = deck.scrollLeft + deck.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const d = Math.abs(childCenter - center);
        if (d < minDist) {
          minDist = d;
          closestIdx = idx;
        }
      });
      if (closestIdx !== mobileIndex) {
        setMobileIndex(closestIdx);
      }
    });
  };

  const currentMobileProject = projects[mobileIndex] || projects[0];

  // ── Mobile Unique UI (< 768px): Touch-Swipeable Interactive Project Deck ──
  if (isMobile) {
    return (
      <section
        id="projects-list"
        className="relative py-6 pb-14"
        style={{ background: '#140d27' }}
      >
        {/* Top Interactive Project Switcher Bar */}
        <div className="px-5 mb-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10">
            {projects.map((proj, idx) => {
              const active = idx === mobileIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollMobileTo(idx)}
                  className="px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5"
                  style={{
                    backgroundColor: active ? `${proj.accentColor}25` : 'transparent',
                    color: active ? '#ffffff' : 'rgba(255,255,255,0.45)',
                    border: active ? `1px solid ${proj.accentColor}60` : '1px solid transparent',
                    boxShadow: active ? `0 0 14px ${proj.accentColor}25` : 'none',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: active ? proj.accentColor : 'rgba(255,255,255,0.25)' }}
                  />
                  {proj.number}
                </button>
              );
            })}
          </div>

          {/* Prev / Next touch controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              aria-label="Previous project"
              className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all ${
                mobileIndex === 0 ? 'text-white/20 border-white/5' : 'text-white/80 bg-white/[0.04] active:scale-95'
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIndex + 1)}
              disabled={mobileIndex === projects.length - 1}
              aria-label="Next project"
              className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all ${
                mobileIndex === projects.length - 1 ? 'text-white/20 border-white/5' : 'text-white/80 bg-white/[0.04] active:scale-95'
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Snap-Scroll Horizontal Card Deck */}
        <div
          ref={mobileDeckRef}
          onScroll={handleMobileDeckScroll}
          className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-3 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              compact={true}
            />
          ))}
        </div>

        {/* Bottom Progress Bar + Swipe Cue */}
        <div className="px-5 mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {projects.map((proj, i) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => scrollMobileTo(i)}
                aria-label={`Select project ${i + 1}`}
                className="py-1"
              >
                <span
                  className="block h-1 rounded-full transition-all duration-300"
                  style={{
                    width: i === mobileIndex ? '26px' : '8px',
                    backgroundColor: i === mobileIndex ? proj.accentColor : 'rgba(255,255,255,0.18)',
                  }}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
            Swipe deck · {currentMobileProject.number}/0{projects.length}
          </span>
        </div>
      </section>
    );
  }

  // ── Tablet / Laptop / PC: Horizontal GSAP scrub layout ────────────────────
  return (
    <section
      ref={sectionRef}
      id="projects-list"
      className="relative"
      style={{ background: '#140d27' }}
    >
      {/* Horizontal scrolling track — overflows intentionally (clipped by GSAP pin wrapper) */}
      <div
        ref={trackRef}
        className="flex items-stretch"
        style={{
          width: `${projects.length * 100}vw`,
          minHeight: '100vh',
          willChange: 'transform',
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>

      {/* Advanced Floating Slider Indicator Dock (Pinned at bottom of viewport) */}
      <div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-auto select-none"
        aria-label="Projects slider navigation"
      >
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#0d0a1a]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-white/20">
          {/* Previous Arrow Button */}
          <button
            type="button"
            onClick={() => scrollToProject(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            data-cursor="hover"
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
              activeIndex === 0
                ? 'text-white/20 cursor-not-allowed'
                : 'text-white/80 hover:text-white hover:bg-white/10 active:scale-95'
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Interactive Slide Segment Pills */}
          <div className="flex items-center gap-2.5 px-1">
            {projects.map((proj, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToProject(i)}
                  aria-label={`Go to slide ${i + 1}: ${proj.title}`}
                  data-cursor="hover"
                  className="relative group py-1.5 focus:outline-none"
                >
                  <span
                    className="block rounded-full transition-all duration-400 ease-out"
                    style={{
                      width: isActive ? '28px' : '7px',
                      height: '7px',
                      backgroundColor: isActive ? proj.accentColor : 'rgba(255,255,255,0.2)',
                      boxShadow: isActive ? `0 0 14px ${proj.accentColor}` : 'none',
                    }}
                  />

                  {/* Tooltip on Hover showing Project Title */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md bg-[#0d0a1a] border border-white/15 text-[10px] font-mono text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-xl">
                    {proj.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Next Arrow Button */}
          <button
            type="button"
            onClick={() => scrollToProject(activeIndex + 1)}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
            data-cursor="hover"
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
              activeIndex === projects.length - 1
                ? 'text-white/20 cursor-not-allowed'
                : 'text-white/80 hover:text-white hover:bg-white/10 active:scale-95'
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

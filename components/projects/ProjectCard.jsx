'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectImage from './ProjectImage';
import MagneticButton from '@/components/shared/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const GithubIconPath =
  'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22';

export default function ProjectCard({ project, index, total, compact = false }) {
  const cardRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const numberRef = useRef(null);

  const projectUrl = project.githubUrl || project.liveUrl || 'https://github.com/Tabsheerul';

  // ── Mobile Interactive Deck Card ─────────────────────────────────────────────
  if (compact) {
    return (
      <article
        ref={cardRef}
        className="relative flex-shrink-0 w-[86vw] max-w-[440px] snap-center rounded-2xl border border-white/10 bg-[#181030]/80 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden"
        style={{
          borderTopColor: `${project.accentColor}60`,
        }}
        aria-label={`Project: ${project.title}`}
      >
        {/* Subtle ambient accent glow */}
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)` }}
        />

        <div className="space-y-4 relative z-10">
          {/* Top badge row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: project.accentColor, boxShadow: `0 0 8px ${project.accentColor}` }}
              />
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em] truncate"
                style={{ color: project.accentColor }}
              >
                {project.type}
              </span>
            </div>
            <span className="font-mono text-[10px] text-white/35 tracking-wider shrink-0">
              {project.number} · {project.date}
            </span>
          </div>

          {/* Visual preview */}
          <ProjectImage project={project} isReversed={false} />

          {/* Title & divider */}
          <div>
            <h3 className="font-display font-bold text-white leading-[1.15] text-[22px] sm:text-[24px]">
              {project.title}
            </h3>
            <div
              className="w-9 h-[2px] rounded-full mt-2.5"
              style={{ backgroundColor: project.accentColor, opacity: 0.65 }}
            />
          </div>

          {/* Description */}
          <p className="text-[13.5px] sm:text-[14px] text-white/60 leading-relaxed font-light">
            {project.description}
          </p>

          {/* Stack pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/65 border border-white/[0.08] rounded-full px-2.5 py-1"
                style={{ background: `${project.accentColor}0d` }}
              >
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: project.accentColor, opacity: 0.75 }}
                />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-2 relative z-10">
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-white font-mono text-[11px] uppercase tracking-[0.16em] transition-all active:scale-[0.98]"
            style={{ borderColor: `${project.accentColor}40` }}
          >
            {project.githubUrl ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d={GithubIconPath} />
                </svg>
                <span>View Repository ↗</span>
              </>
            ) : (
              <span>View Project ↗</span>
            )}
          </a>
        </div>
      </article>
    );
  }

  // ── Tablet / Laptop / PC Horizontal Scrub Slide ─────────────────────────────
  return (
    <article
      ref={cardRef}
      className="relative flex-shrink-0 flex items-center justify-center px-8 md:px-14 lg:px-20 xl:px-28 pt-16 pb-24 md:pt-20 md:pb-28"
      style={{ width: '100vw', minHeight: '100vh' }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Ambient bg glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 55% 50%, ${project.accentColor}09 0%, transparent 70%)`,
        }}
      />

      {/* Large watermark number — top-right on Tablet so it never collides with text, centered-right on Laptop/PC */}
      <div
        ref={numberRef}
        className="pointer-events-none absolute right-8 top-16 lg:top-1/2 lg:-translate-y-1/2 lg:right-12 select-none hidden sm:block"
        aria-hidden="true"
        style={{
          fontSize: 'clamp(130px, 20vw, 320px)',
          fontWeight: 900,
          color: 'transparent',
          WebkitTextStroke: `1px ${project.accentColor}15`,
          lineHeight: 1,
          letterSpacing: '-0.04em',
        }}
      >
        {project.number}
      </div>

      {/* Thin top border */}
      <div
        className="absolute top-0 left-8 right-8 lg:left-24 lg:right-24 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}25, transparent)` }}
      />

      {/* Card content grid:
          Tablet (< lg)  — image top (order-1), content bottom (order-2)
          Laptop/PC (lg+) — content left (lg:order-1), image right (lg:order-2) */}
      <div className="relative z-10 w-full max-w-[1300px] pc:max-w-[1540px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8 lg:gap-14 pc:gap-24 items-center">

        {/* Image: order-1 on tablet, order-2 on laptop/PC */}
        <div ref={imageRef} className="lg:col-span-7 relative order-1 lg:order-2 max-w-[680px] lg:max-w-none mx-auto w-full">
          <div
            className="absolute -inset-6 rounded-3xl opacity-20 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at center, ${project.accentColor}40 0%, transparent 70%)` }}
          />
          <ProjectImage project={project} isReversed={false} />
        </div>

        {/* Content: order-2 on tablet, order-1 on laptop/PC */}
        <div ref={contentRef} className="lg:col-span-5 flex flex-col gap-3.5 lg:gap-5 order-2 lg:order-1">
          {/* Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: project.accentColor, boxShadow: `0 0 8px ${project.accentColor}` }}
              />
              <span
                className="font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: project.accentColor }}
              >
                {project.type}
              </span>
            </div>
            <span className="font-mono text-[11px] text-white/25 tracking-wider">{project.date}</span>
          </div>

          {/* Title */}
          <h3
            className="font-display font-bold text-white leading-[1.1]"
            style={{ fontSize: 'clamp(26px, 3vw, 50px)' }}
          >
            {project.title}
          </h3>

          {/* Accent rule */}
          <div
            className="w-10 h-[2px] rounded-full"
            style={{ backgroundColor: project.accentColor, opacity: 0.55 }}
          />

          {/* Description */}
          <p className="text-[14px] md:text-[15px] lg:text-[16px] text-white/55 leading-relaxed font-light max-w-[460px]">
            {project.description}
          </p>

          {/* Stack pills */}
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] md:text-[11px] text-white/60 border border-white/[0.08] rounded-full px-3 py-1 md:py-1.5 transition-all duration-300 hover:border-purple-400/40 hover:text-white/90"
                style={{ background: `${project.accentColor}07` }}
              >
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: project.accentColor, opacity: 0.65 }}
                />
                {tech}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-1">
            <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex">
              <MagneticButton
                className="!bg-transparent !text-white !border !border-white/15 !text-[11px] !font-mono !uppercase !tracking-[0.18em] !px-7 !py-3 rounded-full hover:!border-purple-400/60 hover:!shadow-lg hover:!shadow-purple-500/15 transition-all flex items-center gap-2.5"
                data-cursor="hover"
              >
                {project.githubUrl ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d={GithubIconPath} />
                    </svg>
                    <span>View Repository ↗</span>
                  </>
                ) : (
                  <span>View Project ↗</span>
                )}
              </MagneticButton>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

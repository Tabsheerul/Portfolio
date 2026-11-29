'use client';

import { scrollToSection } from '@/lib/scroll';

export default function Footer() {
  return (
    <footer
      className="relative py-8 border-t border-white/[0.06] text-center"
      style={{ background: '#0d0a1a' }}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 flex flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollToSection(0, { offset: 0 })}
          data-cursor="hover"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-purple-300/80 hover:text-white transition-colors px-4 py-1.5 rounded-full border border-purple-400/20 hover:border-purple-400/50 bg-purple-500/5"
        >
          <span>Back to Top</span>
          <span aria-hidden="true">↑</span>
        </button>

        <p className="font-mono text-[11px] tracking-[0.1em] text-white/35">
          © {new Date().getFullYear()} Tabsheerul Hafeez. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

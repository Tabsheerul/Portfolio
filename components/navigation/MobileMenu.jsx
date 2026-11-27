'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { scrollToSection } from '@/lib/scroll';

export default function MobileMenu() {
  const { isMenuOpen, closeMenu } = useAppStore();
  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMenuOpen, closeMenu]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';

      gsap.fromTo(
        linksRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.1 }
      );
    } else {
      document.body.style.overflow = '';
      
      gsap.to(linksRef.current, {
        y: 20, opacity: 0, duration: 0.3, stagger: -0.05, ease: 'power2.in'
      });
    }
  }, [isMenuOpen]);

  const links = [
    { name: 'Work', href: '#projects-header', num: '01' },
    { name: 'About', href: '#about', num: '02' },
    { name: 'Skills', href: '#skills-header', num: '03' },
    { name: 'Contact', href: '#contact', num: '04' },
  ];

  const handleNavClick = (e, target) => {
    e.preventDefault();
    closeMenu();
    
    // Wait for menu closing animation before scrolling
    setTimeout(() => {
      scrollToSection(target, { offset: -80 });
    }, 350);
  };

  return (
    <div
      ref={menuRef}
      className={cn(
        "fixed inset-0 z-[9997] flex flex-col transition-all duration-500",
        isMenuOpen ? "opacity-100 pointer-events-auto visible" : "opacity-0 pointer-events-none invisible"
      )}
      style={{ background: '#0d0a1a' }}
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-15%] w-[60vw] h-[60vw] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} />
      </div>

      {/* Top section spaced cleanly below fixed Navbar */}
      <div className="relative z-10 px-6 pt-[72px] pb-3 flex items-center justify-between border-b border-white/[0.05]">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">Navigation</span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-white/25">tabsheerul.dev</span>
      </div>

      {/* Navigation links — centred, large editorial style */}
      <nav className="flex-1 flex flex-col items-start justify-center px-8 sm:px-12 space-y-0">
        {links.map((link, i) => (
          <div key={link.name} className="overflow-hidden w-full border-b border-white/[0.05] py-5">
            <a
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              ref={el => linksRef.current[i] = el}
              className="group flex items-baseline gap-4 w-full"
              data-cursor="hover"
            >
              <span className="font-mono text-[10px] tracking-widest text-white/25 group-hover:text-purple-400/60 transition-colors duration-300 shrink-0 mt-1">
                {link.num}
              </span>
              <span className="font-display text-[40px] sm:text-[52px] font-bold text-white group-hover:text-purple-300 transition-colors duration-300 leading-none tracking-tight">
                {link.name}
              </span>
              <span className="ml-auto text-white/15 group-hover:text-purple-400/50 transition-all duration-300 translate-x-0 group-hover:translate-x-1 text-[22px]">
                ↗
              </span>
            </a>
          </div>
        ))}
      </nav>

      {/* Bottom strip — social + status */}
      <div className="relative z-10 px-8 sm:px-12 py-6 flex items-center justify-between border-t border-white/[0.05]">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/35">Open for work</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Tabsheerul" target="_blank" rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-widest uppercase text-white/30 hover:text-white/70 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/tabsheerul-hafeez" target="_blank" rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-widest uppercase text-white/30 hover:text-white/70 transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

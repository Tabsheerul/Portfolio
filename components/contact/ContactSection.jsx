'use client';

import ContactHeading from './ContactHeading';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import { scrollToSection } from '@/lib/scroll';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-32 min-h-[90vh] overflow-hidden flex flex-col justify-center" style={{ background: '#140d27' }}>
      
      {/* Ambient Glow Background */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 600px 400px at 50% 100%, rgba(168, 85, 247, 0.08), transparent 70%)'
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] pc:max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-12 w-full relative z-10">
        <ContactHeading />
        <ContactInfo />
        <ContactForm />
        <SocialLinks />

        {/* Mobile: clean right-aligned below SocialLinks (zero overlap); Desktop/Tablet: pinned bottom-right */}
        <div className="mt-8 flex justify-end md:hidden">
          <button
            type="button"
            onClick={() => scrollToSection(0, { offset: 0 })}
            data-cursor="hover"
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-purple-400/35 hover:border-purple-400/75 bg-[#120a24]/85 hover:bg-[#1a0f33]/95 backdrop-blur-md shadow-[0_0_24px_rgba(168,85,247,0.18)] hover:shadow-[0_0_32px_rgba(168,85,247,0.38)] transition-all duration-300 active:scale-95"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-purple-100/90 group-hover:text-white font-medium">
              Back to Top
            </span>
            <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-400/35 flex items-center justify-center text-purple-300">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Modern, eye-catching Back to Top button at bottom-right on Tablet/Laptop/PC */}
      <button
        type="button"
        onClick={() => scrollToSection(0, { offset: 0 })}
        data-cursor="hover"
        aria-label="Back to top"
        className="hidden md:inline-flex group absolute bottom-8 right-8 z-20 items-center gap-2.5 px-5 py-2.5 rounded-full border border-purple-400/35 hover:border-purple-400/75 bg-[#120a24]/85 hover:bg-[#1a0f33]/95 backdrop-blur-md shadow-[0_0_24px_rgba(168,85,247,0.18)] hover:shadow-[0_0_32px_rgba(168,85,247,0.38)] transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
      >
        <span className="font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.15em] text-purple-100/90 group-hover:text-white font-medium">
          Back to Top
        </span>
        <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-400/35 flex items-center justify-center text-purple-300 group-hover:text-white group-hover:bg-purple-500/35 transition-all duration-300">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </span>
      </button>
    </section>
  );
}

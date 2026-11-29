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
      </div>

      {/* Small Back to Top button at bottom-right of Let's Talk section */}
      <button
        type="button"
        onClick={() => scrollToSection(0, { offset: 0 })}
        data-cursor="hover"
        aria-label="Back to top"
        className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-purple-300/75 hover:text-white transition-colors px-3 py-1.5 rounded-full border border-purple-400/20 hover:border-purple-400/50 bg-[#0d0a1a]/70 backdrop-blur-sm"
      >
        <span>Top</span>
        <span aria-hidden="true">↑</span>
      </button>
    </section>
  );
}

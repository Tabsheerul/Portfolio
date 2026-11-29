import dynamic from 'next/dynamic';
import HeroSection from '@/components/hero/HeroSection';

const SectionTransition = dynamic(() => import('@/components/transitions/SectionTransition'));
const SystemArchitecture = dynamic(() => import('@/components/diagram/SystemArchitecture'));
const AboutSection = dynamic(() => import('@/components/about/AboutSection'));
const ProjectsHeader = dynamic(() => import('@/components/projects/ProjectsHeader'));
const ProjectList = dynamic(() => import('@/components/projects/ProjectList'));
const SectionTransitionProjects = dynamic(() => import('@/components/transitions/SectionTransitionProjects'));
const SkillsSection = dynamic(() => import('@/components/skills/SkillsSection'));
const FreelanceImpact = dynamic(() => import('@/components/testimonials/FreelanceImpact'));
const RecognitionSection = dynamic(() => import('@/components/recognition/RecognitionSection'));
const ContactSection = dynamic(() => import('@/components/contact/ContactSection'));
const Footer = dynamic(() => import('@/components/shared/Footer'));

export default function Home() {
  return (
    <>
      {/* PART 2 */}
      <HeroSection />
      <SectionTransition />
      <SystemArchitecture />
      <AboutSection />
      
      {/* PART 3 */}
      <ProjectsHeader />
      <ProjectList />
      <SectionTransitionProjects />
      <SkillsSection />
      <FreelanceImpact />
      <RecognitionSection />
      
      {/* PART 4 */}
      <ContactSection />
      <Footer />
    </>
  );
}

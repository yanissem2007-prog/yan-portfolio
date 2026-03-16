import { motion } from 'framer-motion';
import { useEffect } from 'react';
import AboutSection from '../sections/AboutSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../sections/Footer';
import HeroSection from '../sections/HeroSection';
import MarqueeSection from '../sections/MarqueeSection';
import ProjectsSection from '../sections/ProjectsSection';
import SkillsSection from '../sections/SkillsSection';
import StorySection from '../sections/StorySection';
import TradingSection from '../sections/TradingSection';

function HomePage() {
  useEffect(() => {
    document.title = 'Yanis | Junior Full Stack Developer';

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute(
        'content',
        'Yanis is an 18-year-old junior full stack developer and swing trader building premium digital experiences.',
      );
    }
  }, []);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <HeroSection />
      <AboutSection />
      <MarqueeSection />
      <ProjectsSection />
      <SkillsSection />
      <TradingSection />
      <StorySection />
      <ContactSection />
      <Footer />
    </motion.main>
  );
}

export default HomePage;

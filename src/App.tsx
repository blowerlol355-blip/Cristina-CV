import { useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCarousel } from './hooks/useCarousel';
import DustParticles from './components/DustParticles';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ContactSection from './sections/ContactSection';

const TOTAL_SECTIONS = 6;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.9,
  }),
};

export default function App() {
  const { currentIndex, direction, hasEntered, goTo, goNext, goPrev, enter } = useCarousel(TOTAL_SECTIONS);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to top on section change
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex]);

  const renderSection = () => {
    switch (currentIndex) {
      case 0:
        return <HeroSection onEnter={enter} />;
      case 1:
        return <AboutSection />;
      case 2:
        return <ExperienceSection />;
      case 3:
        return <EducationSection />;
      case 4:
        return <SkillsSection />;
      case 5:
        return <ContactSection />;
      default:
        return <HeroSection onEnter={enter} />;
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: 'var(--coraline-bg)' }}
    >
      {/* Dynamic Gradient Background */}
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background: 'linear-gradient(135deg, #0B0D17 0%, #1A1D2E 25%, #0B0D17 50%, #1a1520 75%, #0B0D17 100%)',
          backgroundSize: '400% 400%',
          opacity: 0.6,
        }}
      />

      {/* Dust Particles */}
      <DustParticles />

      {/* Main Content */}
      <AnimatePresence mode="wait" custom={direction}>
        {!hasEntered ? (
          // Hero (before entering the portal)
          <motion.div
            key="hero"
            className="w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <HeroSection onEnter={enter} />
          </motion.div>
        ) : (
          // Carousel sections
          <motion.div
            key={currentIndex}
            className="w-full h-full overflow-y-auto"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 100, damping: 20 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
            }}
          >
            {renderSection()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation (only visible after entering) */}
      {hasEntered && (
        <Navigation
          currentIndex={currentIndex}
          totalSections={TOTAL_SECTIONS}
          onNavigate={(dir) => dir === 'next' ? goNext() : goPrev()}
          onDotClick={goTo}
        />
      )}
    </div>
  );
}

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentIndex: number;
  totalSections: number;
  onNavigate: (direction: 'prev' | 'next') => void;
  onDotClick: (index: number) => void;
}

export default function Navigation({ currentIndex, totalSections, onNavigate, onDotClick }: NavigationProps) {
  const sectionNames = ['Umbral', 'Sobre Mí', 'Experiencia', 'Educación', 'Habilidades', 'Contacto'];

  return (
    <>
      {/* Arrow Navigation */}
      <div className="fixed inset-y-0 left-0 right-0 pointer-events-none z-50 hidden md:block">
        {/* Left Arrow */}
        {currentIndex > 0 && (
          <motion.button
            className="absolute left-8 top-1/2 -translate-y-1/2 pointer-events-auto p-3 rounded-full border-2 transition-colors"
            style={{
              borderColor: 'var(--coraline-thread)',
              color: 'var(--coraline-text)',
              backgroundColor: 'rgba(11, 13, 23, 0.7)',
            }}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 107, 53, 0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('prev')}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
        )}

        {/* Right Arrow */}
        {currentIndex < totalSections - 1 && (
          <motion.button
            className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-auto p-3 rounded-full border-2 transition-colors"
            style={{
              borderColor: 'var(--coraline-thread)',
              color: 'var(--coraline-text)',
              backgroundColor: 'rgba(11, 13, 23, 0.7)',
            }}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 107, 53, 0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('next')}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      {/* Bottom Dots (Mobile & Desktop) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full"
        style={{ backgroundColor: 'rgba(11, 13, 23, 0.8)', backdropFilter: 'blur(10px)' }}
      >
        {Array.from({ length: totalSections }, (_, i) => (
          <button
            key={i}
            onClick={() => onDotClick(i)}
            className="group relative flex flex-col items-center"
          >
            <motion.div
              className="w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor: i === currentIndex ? 'var(--coraline-accent)' : 'rgba(212, 163, 115, 0.4)',
              }}
              animate={{
                scale: i === currentIndex ? 1.4 : 1,
              }}
              whileHover={{ scale: 1.6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
            {/* Tooltip */}
            <span
              className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap font-cinzel opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: 'var(--coraline-thread)' }}
            >
              {sectionNames[i]}
            </span>
          </button>
        ))}
      </div>

      {/* Section Name Indicator */}
      <motion.div
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full font-cinzel text-xs tracking-widest uppercase"
        style={{
          backgroundColor: 'rgba(11, 13, 23, 0.8)',
          backdropFilter: 'blur(10px)',
          color: 'var(--coraline-thread)',
          border: '1px solid rgba(212, 163, 115, 0.2)',
        }}
        key={currentIndex}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {sectionNames[currentIndex]}
      </motion.div>
    </>
  );
}

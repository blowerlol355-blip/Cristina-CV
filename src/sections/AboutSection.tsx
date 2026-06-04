import { motion } from 'framer-motion';
import { User } from 'lucide-react';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/about-section.jpg)',
          filter: 'brightness(0.3) saturate(0.7)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(11, 13, 23, 0.9) 0%, rgba(11, 13, 23, 0.6) 50%, rgba(11, 13, 23, 0.85) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Section Header */}
        <motion.div className="flex items-center gap-4 mb-8" variants={itemVariants}>
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center border-2"
            style={{
              borderColor: 'var(--coraline-accent)',
              backgroundColor: 'rgba(255, 107, 53, 0.1)',
            }}
          >
            <User className="w-6 h-6" style={{ color: 'var(--coraline-accent)' }} />
          </div>
          <div>
            <h2
              className="font-cinzel text-3xl sm:text-4xl font-bold tracking-widest uppercase"
              style={{ color: 'var(--coraline-text)' }}
            >
              Sobre Mí
            </h2>
            <div
              className="w-24 h-0.5 mt-2"
              style={{ backgroundColor: 'var(--coraline-accent)' }}
            />
          </div>
        </motion.div>

        {/* Quote Card */}
        <motion.div
          className="glass-card p-8 sm:p-10 relative"
          variants={itemVariants}
        >
          {/* Decorative stitches */}
          <div className="absolute -left-1 top-8 w-2 h-16 rounded-full" style={{ backgroundColor: 'var(--coraline-accent)' }} />

          {/* Opening quote */}
          <div
            className="font-cinzel-decorative text-6xl leading-none mb-4"
            style={{ color: 'var(--coraline-accent)', opacity: 0.5 }}
          >
            "
          </div>

          {/* Main Text */}
          <p
            className="text-base sm:text-lg leading-relaxed mb-6"
            style={{ color: 'var(--coraline-text)' }}
          >
            Buenos días, me dirijo a ustedes con gran entusiasmo al expresar mi trayectoria laboral se ha centrado en{' '}
            <span style={{ color: 'var(--coraline-accent)' }}>el servicio al cliente</span>{' '}
            y en la{' '}
            <span style={{ color: 'var(--coraline-accent)' }}>creación de experiencias positivas</span>,
            habilidades que considero fundamentales para representar a una marca tan innovadora como la de ustedes.
          </p>

          {/* Closing quote */}
          <div
            className="font-cinzel-decorative text-6xl leading-none text-right"
            style={{ color: 'var(--coraline-accent)', opacity: 0.5 }}
          >
            "
          </div>

          {/* Decorative thread at bottom */}
          <svg className="absolute bottom-4 left-10 right-10 h-4" viewBox="0 0 400 10">
            <motion.line
              x1="0" y1="5" x2="400" y2="5"
              stroke="var(--coraline-thread)"
              strokeWidth="1"
              strokeDasharray="6 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
          </svg>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          className="mt-8 flex items-center gap-3 justify-center"
          variants={itemVariants}
        >
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--coraline-thread)' }} />
          <div className="w-16 h-0.5" style={{ backgroundColor: 'var(--coraline-thread)', opacity: 0.5 }} />
          <div className="w-3 h-3 rounded-full border" style={{ borderColor: 'var(--coraline-accent)' }} />
          <div className="w-16 h-0.5" style={{ backgroundColor: 'var(--coraline-thread)', opacity: 0.5 }} />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--coraline-thread)' }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

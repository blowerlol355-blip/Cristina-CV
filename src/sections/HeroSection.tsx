import { motion } from 'framer-motion';
import DoorPortal from '../components/DoorPortal';

interface HeroSectionProps {
  onEnter: () => void;
}

export default function HeroSection({ onEnter }: HeroSectionProps) {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/door-portal.jpg)',
          filter: 'brightness(0.5)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(11, 13, 23, 0.7) 0%, rgba(11, 13, 23, 0.3) 40%, rgba(11, 13, 23, 0.8) 100%)',
        }}
      />

      {/* Animated Threads */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
        <motion.path
          d="M0 200 Q 200 150, 400 200 T 800 200 T 1200 200 T 1600 200"
          fill="none"
          stroke="var(--coraline-thread)"
          strokeWidth="1"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 600 Q 300 550, 600 600 T 1200 600 T 1800 600"
          fill="none"
          stroke="var(--coraline-thread)"
          strokeWidth="1"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.5, ease: 'easeInOut' }}
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-4">
        {/* Name */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h1
            className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-widest uppercase"
            style={{
              color: 'var(--coraline-text)',
              textShadow: '0 0 30px rgba(78, 205, 196, 0.3), 0 2px 10px rgba(0,0,0,0.5)',
            }}
          >
            Cristina Cordero
          </h1>
        </motion.div>

        {/* Door Portal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <DoorPortal onOpen={onEnter} />
        </motion.div>

        {/* Subtitle */}
        <motion.div
          className="text-center flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <span
            className="font-cinzel text-lg sm:text-xl md:text-2xl tracking-widest uppercase"
            style={{ color: 'var(--coraline-accent)' }}
          >
            Bachiller
          </span>

          {/* Contact info line */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm font-mono-label"
            style={{ color: 'var(--coraline-text-secondary)' }}
          >
            <span>Cristinacordero.1717@gmail.com</span>
            <span className="hidden sm:inline" style={{ color: 'var(--coraline-thread)' }}>|</span>
            <span>0412-8339361</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, var(--coraline-bg), transparent)',
        }}
      />
    </div>
  );
}

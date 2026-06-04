import { motion } from 'framer-motion';
import { Mail, Phone, DoorOpen } from 'lucide-react';

export default function ContactSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
          backgroundImage: 'url(/contact-section.jpg)',
          filter: 'brightness(0.35) saturate(0.6)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(11, 13, 23, 0.8) 0%, rgba(11, 13, 23, 0.6) 50%, rgba(11, 13, 23, 0.9) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-2xl mx-auto px-6 sm:px-8 w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Closing Door Animation */}
        <motion.div
          className="mb-8 flex justify-center"
          variants={itemVariants}
        >
          <motion.div
            animate={{
              rotateY: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ perspective: 400 }}
          >
            <DoorOpen
              className="w-16 h-16"
              style={{ color: 'var(--coraline-accent)' }}
            />
          </motion.div>
        </motion.div>

        {/* Section Header */}
        <motion.div className="mb-10" variants={itemVariants}>
          <h2
            className="font-cinzel text-3xl sm:text-4xl font-bold tracking-widest uppercase mb-4"
            style={{ color: 'var(--coraline-text)' }}
          >
            Contacto
          </h2>
          <div
            className="w-32 h-0.5 mx-auto"
            style={{ backgroundColor: 'var(--coraline-accent)' }}
          />
          <motion.p
            className="mt-6 text-lg italic"
            style={{ color: 'var(--coraline-text-secondary)' }}
            variants={itemVariants}
          >
            "A veces, una puerta cerrada es solo el comienzo de una nueva aventura..."
          </motion.p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center mb-10"
          variants={containerVariants}
        >
          {/* Email Card */}
          <motion.a
            href="mailto:Cristinacordero.1717@gmail.com"
            className="glass-card p-6 flex items-center gap-4 group flex-1 max-w-sm mx-auto"
            variants={itemVariants}
            whileHover={{
              scale: 1.03,
              borderColor: 'var(--coraline-accent)',
            }}
            style={{ border: '1px solid rgba(212, 163, 115, 0.2)' }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255, 107, 53, 0.15)' }}
            >
              <Mail className="w-6 h-6" style={{ color: 'var(--coraline-accent)' }} />
            </div>
            <div className="text-left">
              <p className="text-xs font-mono-label mb-1" style={{ color: 'var(--coraline-text-secondary)' }}>
                Email
              </p>
              <p className="text-sm sm:text-base" style={{ color: 'var(--coraline-text)' }}>
                Cristinacordero.1717@gmail.com
              </p>
            </div>
          </motion.a>

          {/* Phone Card */}
          <motion.a
            href="tel:0412-8339361"
            className="glass-card p-6 flex items-center gap-4 group flex-1 max-w-sm mx-auto"
            variants={itemVariants}
            whileHover={{
              scale: 1.03,
              borderColor: 'var(--coraline-accent)',
            }}
            style={{ border: '1px solid rgba(212, 163, 115, 0.2)' }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(233, 69, 96, 0.15)' }}
            >
              <Phone className="w-6 h-6" style={{ color: 'var(--coraline-accent-secondary)' }} />
            </div>
            <div className="text-left">
              <p className="text-xs font-mono-label mb-1" style={{ color: 'var(--coraline-text-secondary)' }}>
                Teléfono
              </p>
              <p className="text-sm sm:text-base" style={{ color: 'var(--coraline-text)' }}>
                0412-8339361
              </p>
            </div>
          </motion.a>
        </motion.div>

        {/* CTA Message */}
        <motion.div
          className="glass-card p-6 inline-block"
          variants={itemVariants}
        >
          <p className="font-cinzel text-sm tracking-wider" style={{ color: 'var(--coraline-thread)' }}>
            Gracias por cruzar el umbral. Hasta pronto.
          </p>
        </motion.div>

        {/* Decorative bottom elements */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-4"
          variants={itemVariants}
        >
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--coraline-thread)' }} />
          <div className="w-20 h-0.5" style={{ backgroundColor: 'var(--coraline-thread)', opacity: 0.3 }} />
          <motion.div
            className="w-4 h-4 rounded-full border-2"
            style={{ borderColor: 'var(--coraline-accent)' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="w-20 h-0.5" style={{ backgroundColor: 'var(--coraline-thread)', opacity: 0.3 }} />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--coraline-thread)' }} />
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="mt-8 text-xs font-mono-label"
          style={{ color: 'var(--coraline-text-secondary)', opacity: 0.6 }}
          variants={itemVariants}
        >
          © 2025 Cristina Cordero — El Umbral del Otro Mundo
        </motion.p>
      </motion.div>
    </div>
  );
}

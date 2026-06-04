import { motion } from 'framer-motion';
import { GraduationCap, ChefHat, Coffee, GlassWater } from 'lucide-react';

const education = [
  {
    id: 1,
    icon: GraduationCap,
    title: 'Título de Bachiller',
    institution: 'Institución Educativa',
    status: 'Completado',
    color: '#FF6B35',
  },
  {
    id: 2,
    icon: ChefHat,
    title: 'Cheft Profesional',
    institution: 'Formación Gastronómica',
    status: 'Certificado',
    color: '#E94560',
  },
  {
    id: 3,
    icon: Coffee,
    title: 'Barista',
    institution: 'Formación en Cafetería',
    status: 'Certificado',
    color: '#D4A373',
  },
  {
    id: 4,
    icon: GlassWater,
    title: 'Bartender',
    institution: 'Formación en Coctelería',
    status: 'Certificado',
    color: '#4ECDC4',
  },
];

export default function EducationSection() {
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
          backgroundImage: 'url(/education-section.jpg)',
          filter: 'brightness(0.3) saturate(0.6)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(11, 13, 23, 0.7) 0%, rgba(11, 13, 23, 0.9) 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Section Header */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center border-2"
              style={{
                borderColor: 'var(--coraline-accent)',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
              }}
            >
              <GraduationCap className="w-6 h-6" style={{ color: 'var(--coraline-accent)' }} />
            </div>
          </div>
          <h2
            className="font-cinzel text-3xl sm:text-4xl font-bold tracking-widest uppercase"
            style={{ color: 'var(--coraline-text)' }}
          >
            Educación
          </h2>
          <div
            className="w-32 h-0.5 mx-auto mt-4"
            style={{ backgroundColor: 'var(--coraline-accent)' }}
          />
        </motion.div>

        {/* Parchment Card */}
        <motion.div
          className="relative p-8 sm:p-10 rounded-lg"
          variants={itemVariants}
          style={{
            background: 'linear-gradient(135deg, rgba(139, 109, 79, 0.15) 0%, rgba(212, 163, 115, 0.1) 50%, rgba(139, 109, 79, 0.15) 100%)',
            border: '2px dashed var(--coraline-thread)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Wax seal decoration */}
          <motion.div
            className="absolute -top-6 -right-4 sm:-right-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #B8956A 0%, #8B6914 60%, #5a4a00 100%)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.4), inset 0 -3px 8px rgba(0,0,0,0.3)',
            }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-amber-100" />
          </motion.div>

          {/* Title on parchment */}
          <motion.h3
            className="font-cinzel-decorative text-2xl sm:text-3xl text-center mb-8 tracking-wide"
            style={{ color: 'var(--coraline-accent)' }}
            variants={itemVariants}
          >
            Formación Académica
          </motion.h3>

          {/* Education List */}
          <div className="space-y-6">
            {education.map((edu) => {
              const Icon = edu.icon;
              return (
                <motion.div
                  key={edu.id}
                  className="flex items-center gap-4 p-4 rounded-lg transition-colors"
                  style={{
                    backgroundColor: 'rgba(26, 29, 46, 0.4)',
                    borderLeft: `3px solid ${edu.color}`,
                  }}
                  variants={itemVariants}
                  whileHover={{
                    backgroundColor: 'rgba(26, 29, 46, 0.7)',
                    x: 8,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${edu.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: edu.color }} />
                  </div>
                  <div className="flex-1">
                    <h4
                      className="font-cinzel text-base sm:text-lg font-semibold"
                      style={{ color: 'var(--coraline-text)' }}
                    >
                      {edu.title}
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--coraline-text-secondary)' }}>
                      {edu.institution}
                    </p>
                  </div>
                  <span
                    className="text-xs font-mono-label px-2 py-1 rounded"
                    style={{
                      backgroundColor: `${edu.color}20`,
                      color: edu.color,
                      border: `1px solid ${edu.color}40`,
                    }}
                  >
                    {edu.status}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Decorative thread at bottom */}
          <svg className="w-full h-6 mt-8" viewBox="0 0 400 10">
            <motion.line
              x1="0" y1="5" x2="400" y2="5"
              stroke="var(--coraline-thread)"
              strokeWidth="1"
              strokeDasharray="6 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

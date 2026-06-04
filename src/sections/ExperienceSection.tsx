import { motion } from 'framer-motion';
import { Briefcase, ShoppingBag, Coffee, Wrench, Share2 } from 'lucide-react';

const experiences = [
  {
    id: 1,
    icon: ShoppingBag,
    title: 'Asesora de Venta',
    company: 'Tienda de Ropa para Dama',
    description: 'Atención personalizada a clientes, asesoramiento en selección de prendas, manejo de inventario y procesos de venta.',
    color: '#FF6B35',
  },
  {
    id: 2,
    icon: Coffee,
    title: 'Atención al Cliente',
    company: 'Balance — Centro Comercial El Líder',
    year: '2025',
    description: 'Servicio en barra de restaurante, atención a comensales, preparación de bebidas y manejo de caja.',
    color: '#E94560',
  },
  {
    id: 3,
    icon: Wrench,
    title: 'Atención al Cliente y Asesora',
    company: 'Taller Mecánico Gozilla Garage',
    year: '2024',
    description: 'Recepción de clientes, coordinación de servicios mecánicos, seguimiento de reparaciones y atención post-servicio.',
    color: '#4ECDC4',
  },
  {
    id: 4,
    icon: Share2,
    title: 'Promoción en Redes Sociales',
    company: 'Proyectos Independientes',
    description: 'Creación de contenido visual, grabación y edición de videos, gestión de comunidad y promoción de productos en plataformas digitales.',
    color: '#D4A373',
  },
];

export default function ExperienceSection() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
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
          backgroundImage: 'url(/experience-section.jpg)',
          filter: 'brightness(0.25) saturate(0.6)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(11, 13, 23, 0.85) 0%, rgba(11, 13, 23, 0.7) 50%, rgba(11, 13, 23, 0.9) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Section Header */}
        <motion.div className="text-center mb-12" variants={cardVariants}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center border-2"
              style={{
                borderColor: 'var(--coraline-accent)',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
              }}
            >
              <Briefcase className="w-6 h-6" style={{ color: 'var(--coraline-accent)' }} />
            </div>
          </div>
          <h2
            className="font-cinzel text-3xl sm:text-4xl font-bold tracking-widest uppercase"
            style={{ color: 'var(--coraline-text)' }}
          >
            Experiencia Laboral
          </h2>
          <div
            className="w-32 h-0.5 mx-auto mt-4"
            style={{ backgroundColor: 'var(--coraline-accent)' }}
          />
        </motion.div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.id}
                className="glass-card p-6 relative overflow-hidden group"
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Color accent line */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ backgroundColor: exp.color }}
                />

                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${exp.color}20`,
                      border: `1px solid ${exp.color}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: exp.color }} />
                  </div>
                  <div>
                    <h3
                      className="font-cinzel text-lg font-semibold tracking-wide"
                      style={{ color: 'var(--coraline-text)' }}
                    >
                      {exp.title}
                    </h3>
                    <p className="text-sm font-inter" style={{ color: 'var(--coraline-text-secondary)' }}>
                      {exp.company}
                    </p>
                    {exp.year && (
                      <span
                        className="text-xs font-mono-label mt-1 inline-block"
                        style={{ color: 'var(--coraline-accent-secondary)' }}
                      >
                        {exp.year}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed pl-14"
                  style={{ color: 'var(--coraline-text-secondary)' }}
                >
                  {exp.description}
                </p>

                {/* Hover glow effect */}
                <div
                  className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${exp.color}, transparent)`,
                    filter: 'blur(30px)',
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Decorative thread */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <svg width="200" height="20" viewBox="0 0 200 20">
            <motion.path
              d="M0 10 Q 50 0, 100 10 T 200 10"
              fill="none"
              stroke="var(--coraline-thread)"
              strokeWidth="1"
              strokeDasharray="4 2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1.2 }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Users, Lightbulb, RefreshCw, HeartHandshake } from 'lucide-react';

const skills = [
  {
    id: 1,
    icon: Sparkles,
    name: 'Resolución de Problemas',
    description: 'Capacidad para analizar situaciones y encontrar soluciones efectivas',
    color: '#FF6B35',
    eyeColor: '#FF6B35',
  },
  {
    id: 2,
    icon: MessageCircle,
    name: 'Comunicación',
    description: 'Expresión clara y efectiva con clientes y equipo de trabajo',
    color: '#E94560',
    eyeColor: '#E94560',
  },
  {
    id: 3,
    icon: Users,
    name: 'Liderazgo',
    description: 'Capacidad para guiar y motivar a equipos de trabajo',
    color: '#4ECDC4',
    eyeColor: '#4ECDC4',
  },
  {
    id: 4,
    icon: Lightbulb,
    name: 'Creatividad',
    description: 'Pensamiento innovador para generar nuevas ideas y enfoques',
    color: '#D4A373',
    eyeColor: '#D4A373',
  },
  {
    id: 5,
    icon: RefreshCw,
    name: 'Adaptabilidad',
    description: 'Flexibilidad para ajustarse a nuevos entornos y desafíos',
    color: '#9B59B6',
    eyeColor: '#9B59B6',
  },
  {
    id: 6,
    icon: HeartHandshake,
    name: 'Trabajo en Equipo',
    description: 'Colaboración efectiva para alcanzar objetivos comunes',
    color: '#FF6B35',
    eyeColor: '#FF6B35',
  },
  {
    id: 7,
    icon: MessageCircle,
    name: 'Buen Léxico',
    description: 'Dominio del vocabulario para comunicación profesional',
    color: '#E94560',
    eyeColor: '#E94560',
  },
  {
    id: 8,
    icon: HeartHandshake,
    name: 'Orientación al Cliente',
    description: 'Enfoque en la satisfacción y experiencia del cliente',
    color: '#4ECDC4',
    eyeColor: '#4ECDC4',
  },
];

function EyeButton({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const Icon = skill.icon;

  return (
    <motion.div
      className="flex flex-col items-center gap-3 group cursor-pointer"
      whileHover={{ scale: 1.08, y: -5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 12,
        delay: index * 0.1,
      }}
    >
      {/* Eye SVG Button */}
      <div className="relative">
        <svg
          viewBox="0 0 80 60"
          className="w-20 h-14 sm:w-24 sm:h-16"
          style={{ filter: `drop-shadow(0 0 8px ${skill.color}40)` }}
        >
          {/* Eye shape */}
          <motion.ellipse
            cx="40"
            cy="30"
            rx="36"
            ry="24"
            fill={skill.color}
            fillOpacity="0.15"
            stroke={skill.color}
            strokeWidth="2"
            className="group-hover:fill-opacity-25 transition-all duration-300"
          />
          {/* Inner eye */}
          <ellipse
            cx="40"
            cy="30"
            rx="20"
            ry="14"
            fill={skill.color}
            fillOpacity="0.1"
            stroke={skill.color}
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          {/* Button holes (the signature Coraline look) */}
          <motion.circle
            cx="34"
            cy="28"
            r="3"
            fill={skill.color}
            className="animate-eye-blink"
            style={{ transformOrigin: '34px 28px' }}
          />
          <motion.circle
            cx="46"
            cy="28"
            r="3"
            fill={skill.color}
            className="animate-eye-blink-delayed"
            style={{ transformOrigin: '46px 28px' }}
          />
          {/* Thread X cross */}
          <line x1="31" y1="25" x2="37" y2="31" stroke={skill.color} strokeWidth="1.5" opacity="0.7" />
          <line x1="37" y1="25" x2="31" y2="31" stroke={skill.color} strokeWidth="1.5" opacity="0.7" />
          <line x1="43" y1="25" x2="49" y2="31" stroke={skill.color} strokeWidth="1.5" opacity="0.7" />
          <line x1="49" y1="25" x2="43" y2="31" stroke={skill.color} strokeWidth="1.5" opacity="0.7" />
        </svg>

        {/* Icon centered on eye */}
        <div
          className="absolute inset-0 flex items-center justify-center pt-1"
        >
          <Icon
            className="w-4 h-4 sm:w-5 sm:h-5 opacity-60 group-hover:opacity-100 transition-opacity"
            style={{ color: skill.color }}
          />
        </div>
      </div>

      {/* Skill Name */}
      <div className="text-center">
        <h4
          className="font-cinzel text-xs sm:text-sm font-semibold tracking-wide"
          style={{ color: 'var(--coraline-text)' }}
        >
          {skill.name}
        </h4>
        <p
          className="text-xs mt-1 max-w-[140px] hidden sm:block"
          style={{ color: 'var(--coraline-text-secondary)' }}
        >
          {skill.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/skills-section.jpg)',
          filter: 'brightness(0.2) saturate(0.5)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(11, 13, 23, 0.75) 0%, rgba(11, 13, 23, 0.92) 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Section Header */}
        <motion.div className="text-center mb-12" variants={containerVariants}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center border-2"
              style={{
                borderColor: 'var(--coraline-accent)',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
              }}
            >
              <Sparkles className="w-6 h-6" style={{ color: 'var(--coraline-accent)' }} />
            </div>
          </div>
          <h2
            className="font-cinzel text-3xl sm:text-4xl font-bold tracking-widest uppercase"
            style={{ color: 'var(--coraline-text)' }}
          >
            Habilidades
          </h2>
          <div
            className="w-32 h-0.5 mx-auto mt-4"
            style={{ backgroundColor: 'var(--coraline-accent)' }}
          />
          <p className="mt-4 text-sm" style={{ color: 'var(--coraline-text-secondary)' }}>
            Cada ojo representa una habilidad clave
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 sm:gap-10"
          variants={containerVariants}
        >
          {skills.map((skill, index) => (
            <EyeButton key={skill.id} skill={skill} index={index} />
          ))}
        </motion.div>

        {/* Decorative thread */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5 }}
        >
          <svg width="300" height="30" viewBox="0 0 300 30">
            <motion.path
              d="M0 15 Q 75 5, 150 15 T 300 15"
              fill="none"
              stroke="var(--coraline-thread)"
              strokeWidth="1"
              strokeDasharray="6 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, delay: 1.5 }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

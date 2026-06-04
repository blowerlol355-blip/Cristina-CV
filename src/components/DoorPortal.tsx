import { useState } from 'react';
import { motion } from 'framer-motion';

interface DoorPortalProps {
  onOpen: () => void;
}

export default function DoorPortal({ onOpen }: DoorPortalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [lightExpand, setLightExpand] = useState(false);

  const handleClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      setLightExpand(true);
      setTimeout(() => {
        onOpen();
      }, 800);
    }, 600);
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Door Frame Container */}
      <motion.div
        className="relative cursor-pointer"
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Door Frame (wall with opening) */}
        <div className="relative w-64 h-80 sm:w-80 sm:h-96">
          {/* Light glow behind the door */}
          <motion.div
            className="absolute inset-0 rounded-t-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(78, 205, 196, 0.8) 0%, rgba(78, 205, 196, 0.3) 40%, transparent 70%)',
              filter: 'blur(20px)',
            }}
            animate={{
              scale: lightExpand ? 8 : isOpen ? 1.5 : [1, 1.1, 1],
              opacity: lightExpand ? 1 : isOpen ? 0.9 : [0.4, 0.6, 0.4],
            }}
            transition={{
              scale: { duration: lightExpand ? 1.5 : 0.8, ease: 'easeOut' },
              opacity: { duration: lightExpand ? 1.5 : 3, repeat: lightExpand ? 0 : Infinity },
            }}
          />

          {/* Door SVG */}
          <svg
            viewBox="0 0 320 400"
            className="w-full h-full relative z-10"
            style={{ filter: 'drop-shadow(0 0 20px rgba(78, 205, 196, 0.3))' }}
          >
            {/* Door Frame (arch) */}
            <defs>
              <linearGradient id="woodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2a1f14" />
                <stop offset="30%" stopColor="#4a3728" />
                <stop offset="70%" stopColor="#3d2d1f" />
                <stop offset="100%" stopColor="#2a1f14" />
              </linearGradient>
              <linearGradient id="doorGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5c4033" />
                <stop offset="50%" stopColor="#8b6914" />
                <stop offset="100%" stopColor="#5c4033" />
              </linearGradient>
              <radialGradient id="lightGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4ECDC4" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#4ECDC4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#4ECDC4" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Outer frame */}
            <path
              d="M40 400 L40 120 Q40 40 160 40 Q280 40 280 120 L280 400"
              fill="none"
              stroke="url(#woodGradient)"
              strokeWidth="24"
              strokeLinecap="round"
            />

            {/* Inner frame shadow */}
            <path
              d="M52 400 L52 120 Q52 52 160 52 Q268 52 268 120 L268 400"
              fill="none"
              stroke="#1a110a"
              strokeWidth="4"
            />

            {/* The door (animated) */}
            <motion.g
              style={{ transformOrigin: '68px 200px' }}
              animate={{
                rotateY: isOpen ? -110 : 0,
                scale: lightExpand ? 0.8 : 1,
              }}
              transition={{
                rotateY: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
                scale: { duration: 1.5, ease: 'easeOut' },
              }}
            >
              {/* Door panel */}
              <rect
                x="68"
                y="64"
                width="184"
                height="336"
                rx="4"
                fill="url(#doorGradient)"
                stroke="#3d2d1f"
                strokeWidth="2"
              />

              {/* Wood grain lines */}
              <line x1="100" y1="64" x2="100" y2="400" stroke="#4a3728" strokeWidth="1" opacity="0.5" />
              <line x1="140" y1="64" x2="140" y2="400" stroke="#4a3728" strokeWidth="1" opacity="0.5" />
              <line x1="180" y1="64" x2="180" y2="400" stroke="#4a3728" strokeWidth="1" opacity="0.5" />
              <line x1="220" y1="64" x2="220" y2="400" stroke="#4a3728" strokeWidth="1" opacity="0.5" />

              {/* Door panels (decorative rectangles) */}
              <rect x="88" y="84" width="60" height="100" rx="2" fill="#6b5028" stroke="#4a3728" strokeWidth="1" opacity="0.6" />
              <rect x="172" y="84" width="60" height="100" rx="2" fill="#6b5028" stroke="#4a3728" strokeWidth="1" opacity="0.6" />
              <rect x="88" y="220" width="60" height="120" rx="2" fill="#6b5028" stroke="#4a3728" strokeWidth="1" opacity="0.6" />
              <rect x="172" y="220" width="60" height="120" rx="2" fill="#6b5028" stroke="#4a3728" strokeWidth="1" opacity="0.6" />

              {/* Hinges */}
              <rect x="64" y="120" width="8" height="24" rx="2" fill="#8B7355" stroke="#5a4a3a" strokeWidth="1" />
              <rect x="64" y="320" width="8" height="24" rx="2" fill="#8B7355" stroke="#5a4a3a" strokeWidth="1" />

              {/* Doorknob */}
              <circle cx="230" cy="240" r="10" fill="#D4A373" stroke="#B8956A" strokeWidth="2" />
              <circle cx="230" cy="240" r="4" fill="#8B7355" />
            </motion.g>

            {/* Light coming through (visible when door opens) */}
            <motion.ellipse
              cx="160"
              cy="220"
              rx="80"
              ry="160"
              fill="url(#lightGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
          </svg>

          {/* Click hint */}
          {!isOpen && (
            <motion.div
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center whitespace-nowrap"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="font-cinzel text-sm tracking-widest" style={{ color: 'var(--coraline-thread)' }}>
                Toca la puerta para entrar
              </span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

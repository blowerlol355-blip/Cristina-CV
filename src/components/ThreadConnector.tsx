import { motion } from 'framer-motion';

interface ThreadConnectorProps {
  activeIndex: number;
  totalSections: number;
}

export default function ThreadConnector({ activeIndex, totalSections }: ThreadConnectorProps) {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3">
      {Array.from({ length: totalSections }, (_, i) => (
        <div key={i} className="flex flex-col items-center">
          {/* Dot */}
          <motion.div
            className="w-3 h-3 rounded-full border-2 cursor-pointer transition-colors"
            style={{
              borderColor: i <= activeIndex ? 'var(--coraline-accent)' : 'var(--coraline-thread)',
              backgroundColor: i === activeIndex ? 'var(--coraline-accent)' : i < activeIndex ? 'var(--coraline-thread)' : 'transparent',
            }}
            animate={{
              scale: i === activeIndex ? [1, 1.3, 1] : 1,
              boxShadow: i === activeIndex
                ? ['0 0 0px var(--coraline-accent)', '0 0 10px var(--coraline-accent)', '0 0 0px var(--coraline-accent)']
                : '0 0 0px transparent',
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Thread line between dots */}
          {i < totalSections - 1 && (
            <motion.div
              className="w-0.5 h-6"
              style={{
                backgroundColor: i < activeIndex ? 'var(--coraline-thread)' : 'rgba(212, 163, 115, 0.2)',
              }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

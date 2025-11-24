import { motion } from 'motion/react';

export function FloatingSparkles() {
  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 2 + Math.random() * 4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-100vh',
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: sparkle.duration,
            repeat: Infinity,
            delay: sparkle.animationDelay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
          }}
          className="rounded-full bg-gradient-to-br from-pink-300 to-purple-300"
        />
      ))}
    </div>
  );
}

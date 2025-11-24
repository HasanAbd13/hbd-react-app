import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function HeartDecoration() {
  return (
    <>
      {/* Top left heart cluster */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-10 opacity-20"
      >
        <Heart className="w-16 h-16 text-pink-400" fill="currentColor" />
      </motion.div>
      
      {/* Top right hearts */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute top-40 right-20 opacity-20"
      >
        <Heart className="w-12 h-12 text-purple-400" fill="currentColor" />
      </motion.div>
      
      {/* Middle left */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-1/2 left-5 opacity-15"
      >
        <Heart className="w-20 h-20 text-pink-300" fill="currentColor" />
      </motion.div>
      
      {/* Middle right */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="absolute top-1/3 right-10 opacity-15"
      >
        <Heart className="w-14 h-14 text-purple-300" fill="currentColor" />
      </motion.div>
      
      {/* Bottom left */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="absolute bottom-40 left-16 opacity-20"
      >
        <Heart className="w-10 h-10 text-pink-400" fill="currentColor" />
      </motion.div>
      
      {/* Bottom right */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2.5,
        }}
        className="absolute bottom-60 right-16 opacity-20"
      >
        <Heart className="w-18 h-18 text-purple-400" fill="currentColor" />
      </motion.div>
    </>
  );
}

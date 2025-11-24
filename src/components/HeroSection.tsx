import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative pt-20 pb-16 px-4 text-center overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10"
      >
        {/* Sparkles accent */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block mb-4"
        >
          <Sparkles className="w-12 h-12 text-pink-400 mx-auto" fill="currentColor" />
        </motion.div>
        
        {/* Main birthday message */}
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Happy Birthday, My Love
        </motion.h1>
        
        {/* Decorative hearts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex justify-center items-center gap-3 mb-6"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
          </motion.div>
          <span className="text-purple-300 text-2xl">♡</span>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <Heart className="w-8 h-8 text-pink-500" fill="currentColor" />
          </motion.div>
          <span className="text-purple-300 text-2xl">♡</span>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
          </motion.div>
        </motion.div>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="text-purple-600 max-w-2xl mx-auto"
        >
          To the most beautiful soul who lights up my world every single day
        </motion.p>
      </motion.div>
    </section>
  );
}

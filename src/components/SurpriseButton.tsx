import { motion } from 'motion/react';
import { Gift, Sparkles } from 'lucide-react';

interface SurpriseButtonProps {
  showSurprise: boolean;
  setShowSurprise: (show: boolean) => void;
}

export function SurpriseButton({ showSurprise, setShowSurprise }: SurpriseButtonProps) {
  return (
    <section className="py-16 px-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="text-center"
      >
        <motion.button
          onClick={() => setShowSurprise(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 text-white rounded-full shadow-[0_8px_30px_rgb(236,72,153,0.3)] hover:shadow-[0_8px_40px_rgb(236,72,153,0.4)] transition-shadow duration-300"
        >
          <Gift className="w-6 h-6" />
          <span className="tracking-wide">Open Your Surprise</span>
          <Sparkles className="w-5 h-5" />
          
          {/* Animated glow */}
          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full blur-md -z-10"
          />
        </motion.button>
        
        {/* Small sparkles around button */}
        <div className="relative">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-12 left-1/2 -translate-x-20"
          >
            <Sparkles className="w-4 h-4 text-pink-400" fill="currentColor" />
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -top-12 left-1/2 translate-x-16"
          >
            <Sparkles className="w-4 h-4 text-purple-400" fill="currentColor" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

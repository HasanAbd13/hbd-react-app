import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart } from 'lucide-react';

export function PhotoFrame() {
  return (
    <section className="py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="max-w-md mx-auto"
      >
        {/* Photo frame container */}
        <div className="relative">
          {/* Decorative ribbon */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
            <div className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full shadow-lg">
              <span className="text-sm">Us ♡</span>
            </div>
          </div>
          
          {/* Photo frame */}
          <div className="relative bg-white p-4 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-pink-100">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80"
                alt="Couple photo"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Corner hearts */}
            <div className="absolute -top-2 -right-2">
              <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
            </div>
            <div className="absolute -bottom-2 -left-2">
              <Heart className="w-6 h-6 text-purple-400" fill="currentColor" />
            </div>
          </div>
          
          {/* Floating hearts decoration */}
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-8 top-1/4"
          >
            <Heart className="w-8 h-8 text-pink-300 opacity-60" fill="currentColor" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -left-8 top-2/3"
          >
            <Heart className="w-6 h-6 text-purple-300 opacity-60" fill="currentColor" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

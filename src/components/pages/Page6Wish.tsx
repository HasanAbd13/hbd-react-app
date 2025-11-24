import { motion } from 'motion/react';
import { Scroll, Heart, ArrowLeft, Sparkles, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Page6WishProps {
  onBack: () => void;
  onNext: () => void;
}

export function Page6Wish({ onBack, onNext }: Page6WishProps) {
  const decorativePhotos = [
    'https://images.unsplash.com/photo-1758874089276-43bfb6c23150?w=400&q=80',
    'https://images.unsplash.com/photo-1758524941514-095dbccc676f?w=400&q=80',
    'https://images.unsplash.com/photo-1506014299253-3725319c0f69?w=400&q=80',
  ];

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-pink-500 hover:text-pink-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Menu
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-400 to-purple-400 mb-6 shadow-lg"
          >
            <Scroll className="w-10 h-10 text-white" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            My Birthday Wishes For You
          </h1>
          <p className="text-purple-600">
            Every wish comes straight from my heart
          </p>
        </motion.div>

        {/* Main content area */}
        <div className="relative">
          {/* Floating decorative photos */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden lg:block absolute -left-32 top-20"
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [-5, -10, -5]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-40 h-40 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.15)] border-4 border-white"
            >
              <ImageWithFallback
                src={decorativePhotos[0]}
                alt="Memory 1"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="hidden lg:block absolute -right-32 top-40"
          >
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [5, 10, 5]
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-40 h-40 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.15)] border-4 border-white"
            >
              <ImageWithFallback
                src={decorativePhotos[1]}
                alt="Memory 2"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="hidden lg:block absolute -left-28 bottom-20"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-32 h-32 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.15)] border-4 border-white"
            >
              <ImageWithFallback
                src={decorativePhotos[2]}
                alt="Memory 3"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Scroll/Paper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative mx-auto max-w-3xl"
          >
            {/* Paper texture */}
            <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgb(0,0,0,0.15)] border-4 border-amber-100 relative overflow-hidden">
              {/* Decorative top edge */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-amber-100 to-transparent opacity-50" />
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-100 to-transparent opacity-50" />

              {/* Sparkle decorations */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute top-6 right-6"
              >
                <Sparkles className="w-6 h-6 text-amber-400" />
              </motion.div>

              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-6 left-6"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
              </motion.div>

              {/* Content */}
              <div className="space-y-6 relative z-10">
                <div className="text-center mb-8">
                  <div className="flex justify-center gap-2 mb-4">
                    <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
                    <Heart className="w-6 h-6 text-rose-500" fill="currentColor" />
                    <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
                  </div>
                  <h2 className="text-pink-600">My Wishes For You</h2>
                </div>

                <div className="space-y-5 text-amber-900 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-purple-600">Your Personalities:</strong> I hope you always stay the Ovi I know you are, 
                      the warm one who cares for your family, your friends, and also for me. 
                      And may you always be surrounded by good people who make your days lighter and filled with love.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-pink-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-pink-600">Health & Happiness:</strong> May this year be full of things that make you smile, 
                      strong health, and a peaceful heart. 
                      You truly deserve all the happiness, love.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-rose-600">Dreams Come True:</strong> I hope all your dreams and wishes slowly come true.
                       I believe in you, and I’ll be here supporting you every step of the way.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-purple-600">Endless Love:</strong> May our love grow deeper and warmer every single day. 
                      I can’t wait to share more moments, stories, and beautiful memories with you.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-pink-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-pink-600">Inner Peace:</strong> May you find peace in every 
                      moment, strength in every challenge, and beauty in every day. I hope you always find calm in every moment, 
                      strength when things get tough, and little things that make life feel beautiful. You’re amazing, and I want you to feel that every day.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-rose-400 mt-1 flex-shrink-0" fill="currentColor" />
                    <p>
                      <strong className="text-rose-600">Unforgettable Moments:</strong> May this year be 
                      filled with laughter, adventure, and unforgettable experiences. I hope our days ahead are filled with laughter, 
                      small adventures, and fun experiences we’ll enjoy together. Let’s make this year the most beautiful one for us!
                    </p>
                  </div>
                </div>

                {/* Closing */}
                <div className="text-center pt-6 border-t-2 border-amber-200 mt-8">
                  <p className="text-purple-700 italic mb-3">
                    You are my greatest blessing, and I'm so grateful to celebrate another year of your 
                    beautiful life. Happy Birthday, my love! 🎂✨
                  </p>
                  <div className="flex justify-center items-center gap-2">
                    <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
                    <span className="text-pink-600">All my love, forever</span>
                    <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Continue button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 text-white rounded-full shadow-[0_8px_30px_rgb(236,72,153,0.3)] hover:shadow-[0_8px_40px_rgb(236,72,153,0.4)] transition-shadow duration-300"
          >
            <span>Continue to Final Message</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function MessageSection() {
  return (
    <section className="py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        {/* Message card */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-pink-100/50 relative">
          {/* Small heart decorations */}
          <div className="absolute top-4 left-4">
            <Heart className="w-4 h-4 text-pink-300" fill="currentColor" />
          </div>
          <div className="absolute top-4 right-4">
            <Heart className="w-4 h-4 text-purple-300" fill="currentColor" />
          </div>
          <div className="absolute bottom-4 left-8">
            <Heart className="w-3 h-3 text-pink-200" fill="currentColor" />
          </div>
          <div className="absolute bottom-4 right-8">
            <Heart className="w-3 h-3 text-purple-200" fill="currentColor" />
          </div>
          
          {/* Message content */}
          <div className="space-y-6 text-center">
            <h2 className="text-pink-500">To My Darling</h2>
            
            <div className="space-y-4 text-purple-700 leading-relaxed">
              <p>
                On this special day, I want you to know how incredibly blessed I am to have you in my life. 
                You bring so much joy, love, and light into every moment we share together.
              </p>
              
              <p>
                Your smile is my favorite sight, your laugh is my favorite sound, and your happiness is my favorite goal. 
                Every day with you is a beautiful adventure, and I'm so grateful for all the memories we've created.
              </p>
              
              <p>
                Today, I celebrate you — not just another year older, but another year of being the amazing, 
                wonderful person that you are. May this year bring you all the love, success, and happiness you deserve.
              </p>
              
              <p className="text-pink-600 italic">
                I love you more than words can express, today and always. ♡
              </p>
            </div>
            
            {/* Signature */}
            <div className="pt-4 border-t border-pink-100">
              <p className="text-purple-500 italic">Forever yours,</p>
              <div className="mt-2 flex justify-center items-center gap-2">
                <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
                <span className="text-pink-500">Your Love</span>
                <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

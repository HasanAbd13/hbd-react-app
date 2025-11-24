import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Lock, Sparkles } from 'lucide-react';

interface Page1LoginProps {
  onLogin: () => void;
}

export function Page1Login({ onLogin }: Page1LoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '2811') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full"
      >
        {/* Decorative hearts */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-center mb-8"
        >
          <Heart className="w-16 h-16 text-pink-400 mx-auto" fill="currentColor" />
        </motion.div>

        {/* Main card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-pink-100">
          {/* Sparkle decoration */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-purple-400" />
            </motion.div>
          </div>

          {/* Welcome text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Welcome, Shafika Nabila Oviana
            </h1>
            <p className="text-purple-600">
              This special place is just for you.
              <br />
              Enter the secret code to continue... 💕
            </p>
          </motion.div>

          {/* Password form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label htmlFor="password" className="block mb-2 text-pink-600 text-sm">
                Secret Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className={`w-full pl-12 pr-4 py-3 rounded-2xl border-2 transition-colors bg-white/50 backdrop-blur-sm ${
                    error 
                      ? 'border-red-300 focus:border-red-400' 
                      : 'border-pink-200 focus:border-pink-400'
                  } focus:outline-none`}
                />
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm mt-2"
                >
                  Oops! Try again, sweetheart 💗
                </motion.p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              Enter
            </motion.button>
          </motion.form>

          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-6 text-purple-400 text-sm"
          >
            Hint: A special day, the day you were born ✨
          </motion.p>
        </div>

        {/* Bottom decoration */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex justify-center gap-2 mt-8"
        >
          <Heart className="w-4 h-4 text-pink-300" fill="currentColor" />
          <Heart className="w-4 h-4 text-purple-300" fill="currentColor" />
          <Heart className="w-4 h-4 text-pink-300" fill="currentColor" />
        </motion.div>
      </motion.div>
    </div>
  );
}

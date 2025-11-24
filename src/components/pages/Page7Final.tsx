import { motion } from 'motion/react';
import { Heart, Download, Home } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Page7FinalProps {
  onBackHome: () => void;
}

export function Page7Final({ onBackHome }: Page7FinalProps) {
  const handleDownloadWallpaper = () => {
    // Create a canvas for the wallpaper
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;
    
    // Set wallpaper dimensions (standard phone wallpaper size)
    canvas.width = 1080;
    canvas.height = 1920;
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#fce7f3'); // pink-100
    gradient.addColorStop(0.5, '#f3e8ff'); // purple-100
    gradient.addColorStop(1, '#ffffff'); // white
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ec4899'; // pink-500
    
    // Main message
    ctx.font = 'bold 60px sans-serif';
    ctx.fillText('Terima kasih', canvas.width / 2, 800);
    ctx.fillText('sudah lahir.', canvas.width / 2, 900);
    
    ctx.font = 'bold 70px sans-serif';
    ctx.fillText('Aku cinta kamu.', canvas.width / 2, 1050);
    
    // Add hearts
    ctx.fillStyle = '#f472b6'; // pink-400
    ctx.font = '80px sans-serif';
    ctx.fillText('♡', canvas.width / 2, 1200);
    
    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'birthday-wallpaper.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <div className="min-h-screen px-4 py-12 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-pink-100"
        >
          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8"
          >
            <div className="relative aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden shadow-lg">
              {/* Illustration placeholder - using a romantic couple illustration */}
              <div className="w-full h-full bg-gradient-to-br from-pink-200 via-purple-200 to-rose-200 flex items-center justify-center relative">
                <ImageWithFallback
                  src="/image/IMG_final.JPG"
                  alt="Couple hugging illustration"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay illustration effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent" />
              </div>
              
              {/* Floating hearts around illustration */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  x: [0, 5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4"
              >
                <Heart className="w-12 h-12 text-pink-400" fill="currentColor" />
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  x: [0, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4"
              >
                <Heart className="w-10 h-10 text-purple-400" fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center space-y-4 mb-8"
          >
            <h1 className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent leading-tight">
              Terima kasih udah ada di hidup aku.
            </h1>
            <h2 className="text-pink-600">
              I love you most bebee.
            </h2>
            
            {/* Hearts decoration */}
            <div className="flex justify-center gap-2 pt-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              >
                <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="space-y-4"
          >
            {/* Download Wallpaper Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadWallpaper}
              className="w-full py-4 px-6 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center gap-3"
            >
              <Download className="w-5 h-5" />
              <span>Download Wallpaper</span>
            </motion.button>

            {/* Back to Home Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBackHome}
              className="w-full py-4 px-6 bg-white border-2 border-pink-300 text-pink-600 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center justify-center gap-3"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-8"
        >
          <p className="text-purple-400 text-sm italic">
            Selamat ulang tahun, sayangku 💕
          </p>
        </motion.div>
      </div>
    </div>
  );
}

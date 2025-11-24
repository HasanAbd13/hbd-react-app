import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Page3JourneyProps {
  onBack: () => void;
}

export function Page3Journey({ onBack }: Page3JourneyProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const photos = [
    {
      id: 1,
      url: '/image/IMG1.JPG',
      caption: 'Our journey starts here',
    },
    {
      id: 2,
      url: '/image/IMG2.JPG',
      caption: 'We spent time at Timezone and had a great time together',
    },
    {
      id: 3,
      url: '/image/IMG3.JPG',
      caption: 'Enjoying the moments and trying new things together',
    },
    {
      id: 4,
      url: '/image/IMG4.JPG',
      caption: 'Sweet moments and so much fun together',
    },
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
              rotate: [0, 5, -5, 0],
              y: [0, -5, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-400 to-rose-400 mb-6 shadow-lg"
          >
            <Camera className="w-10 h-10 text-white" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Our Journey Together
          </h1>
          <p className="text-purple-600">
            Every photo tells a story of our love
          </p>
        </motion.div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedPhoto(photo.id)}
              className="relative group"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-white">
                <div className="aspect-square">
                  <ImageWithFallback
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm">Click to view</p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Photo modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Photo */}
              <div className="bg-white rounded-3xl p-4 shadow-2xl">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={photos.find(p => p.id === selectedPhoto)?.url || ''}
                    alt="Selected photo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <p className="text-purple-700">
                    {photos.find(p => p.id === selectedPhoto)?.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

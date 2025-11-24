import { motion } from 'motion/react';
import { Heart, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Page4MomentProps {
  onBack: () => void;
}

export function Page4Moment({ onBack }: Page4MomentProps) {
  const moments = [
    {
      id: 1,
      image: '/image/IMG_1.JPG',
      title: 'Our Graduation Day',
      description: 'Aku masih inget dimana kita hampir gak foto di hari kelulusan duluu, terus akhirnya kita foto tak samperin di rumah amirah sambil malu diliatin dhila sama yumek WKWK.',
    },
    {
      id: 2,
      image: '/image/IMG_2.JPG',
      title: 'Our First Photobox',
      description: 'Momen kita pertama kali photobox dengan susah payah segala drama awalnya kamu gamau, tiba tiba aku mager dan kamu sebelzz. Eh Aku malah ketagihan sekarang OMG cubangett. AYOKK kita hunting photobox lagi yaaa!',
    },
    {
      id: 3,
      image: '/image/IMG_3.PNG',
      title: 'Forever & Always',
      description: 'Pokoknya semua yang dilakuin sama kamu tuh seruuu banget. Entah kita bercanda bareng, mesra mesraan bareng, kadang musuhan kaya tom & jerry, ledek ledekan. Sama kamu tuh seru dan jadiin motivasi aku buat ngusahain kita nikmatin momen ini selamanya. I choose you jadi pasangan aku sampe maut pisahin kita.',
    },
  ];

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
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
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-400 to-pink-400 mb-6 shadow-lg"
          >
            <Heart className="w-10 h-10 text-white" fill="currentColor" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Our Special Moments
          </h1>
          <p className="text-purple-600">
            Memories that will last forever
          </p>
        </motion.div>

        {/* Moment cards */}
        <div className="space-y-8">
          {moments.map((moment, index) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.2, duration: 0.8 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-pink-100"
            >
              <div className="md:flex">
                {/* Photo */}
                <div className={`md:w-1/2 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="aspect-square md:h-full">
                    <ImageWithFallback
                      src={moment.image}
                      alt={moment.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="w-5 h-5 text-pink-400" fill="currentColor" />
                    <h3 className="text-pink-600">{moment.title}</h3>
                  </div>
                  <p className="text-purple-700 leading-relaxed">
                    {moment.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

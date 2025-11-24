import { motion } from 'motion/react';
import { Camera, Heart, Mail, Scroll, Sparkles } from 'lucide-react';

interface Page2HomeProps {
  onNavigate: (page: number) => void;
}

export function Page2Home({ onNavigate }: Page2HomeProps) {
  const menuItems = [
    {
      id: 3,
      title: 'Journey',
      icon: Camera,
      color: 'from-pink-400 to-rose-400',
      description: 'Our beautiful memories',
    },
    {
      id: 4,
      title: 'Moment',
      icon: Heart,
      color: 'from-purple-400 to-pink-400',
      description: 'Special times together',
    },
    {
      id: 5,
      title: 'Message',
      icon: Mail,
      color: 'from-rose-400 to-pink-400',
      description: 'A letter for you',
    },
    {
      id: 6,
      title: 'Wish',
      icon: Scroll,
      color: 'from-pink-400 to-purple-400',
      description: 'My birthday wishes',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-pink-400 mx-auto" fill="currentColor" />
          </motion.div>
          
          <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Happy Birthday, Darling
          </h1>
          <p className="text-purple-600">
            Choose where you'd like to explore first...
          </p>
        </motion.div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.id)}
              className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-pink-100 hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)] transition-all duration-300 group"
            >
              {/* Icon background glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="relative">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} mb-4 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Text */}
                <h3 className="mb-2 text-pink-600">{item.title}</h3>
                <p className="text-purple-600 text-sm">{item.description}</p>
              </div>

              {/* Corner heart decoration */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
                className="absolute top-4 right-4 opacity-20"
              >
                <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
              </motion.div>
            </motion.button>
          ))}
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-purple-400 text-sm">
            Made with all my love, just for you 💕
          </p>
        </motion.div>
      </div>
    </div>
  );
}

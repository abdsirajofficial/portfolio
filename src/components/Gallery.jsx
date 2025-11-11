import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState(null);

  const moments = [
    {
      id: 1,
      title: 'Team Achievement',
      emoji: '🏆',
      gradient: 'from-yellow-500 to-orange-500',
      description: 'Winning the hackathon with our innovative solution',
    },
    {
      id: 2,
      title: 'Conference Talk',
      emoji: '🎤',
      gradient: 'from-purple-500 to-pink-500',
      description: 'Speaking about modern web development practices',
    },
    {
      id: 3,
      title: 'Workshop Session',
      emoji: '👥',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Teaching UI/UX design principles to students',
    },
    {
      id: 4,
      title: 'Project Launch',
      emoji: '🚀',
      gradient: 'from-green-500 to-emerald-500',
      description: 'Successfully launching a major client project',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="gallery" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Best Moments
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Memorable moments from my professional journey
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {moments.map((moment, index) => (
            <motion.div
              key={moment.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedImage(moment)}
              className="glass-card cursor-pointer group overflow-hidden"
            >
              <div className={`relative aspect-square bg-gradient-to-br ${moment.gradient} flex items-center justify-center overflow-hidden`}>
                <motion.div
                  className="text-8xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  {moment.emoji}
                </motion.div>

                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
                >
                  <p className="text-white text-center font-medium">
                    Click to view
                  </p>
                </motion.div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-white mb-1 group-hover:text-gradient transition-all">
                  {moment.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2">
                  {moment.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-lg flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full"
          >
            {/* Close Button */}
            <motion.button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/20"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <div className="glass-card overflow-hidden">
              <div className={`aspect-video bg-gradient-to-br ${selectedImage.gradient} flex items-center justify-center`}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="text-9xl"
                >
                  {selectedImage.emoji}
                </motion.div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-gradient mb-4">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-300 text-lg">
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;


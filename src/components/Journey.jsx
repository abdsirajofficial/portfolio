import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Palette, Code2, Server, Cloud, Rocket, TrendingUp } from 'lucide-react';

const Journey = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: '2023',
      title: 'Frontend Developer',
      subtitle: 'UI/UX Focus',
      icon: Palette,
      color: 'from-cyan-500 to-blue-500',
      skills: ['React', 'Tailwind CSS', 'Figma', 'Responsive Design'],
      description: 'Started my journey creating beautiful, user-friendly interfaces',
    },
    {
      year: '2024',
      title: 'Full Stack Developer',
      subtitle: 'End-to-End Development',
      icon: Code2,
      color: 'from-blue-500 to-violet-500',
      skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
      description: 'Expanded skillset to backend development and databases',
    },
    {
      year: '2025',
      title: 'DevOps Engineer',
      subtitle: 'Current Role',
      icon: Server,
      color: 'from-violet-500 to-purple-500',
      skills: ['Docker', 'CI/CD', 'Linux', 'Kubernetes'],
      description: 'Now automating, deploying, and scaling applications',
      active: true,
    },
    {
      year: '2026',
      title: 'Cloud Architect',
      subtitle: 'Goal',
      icon: Cloud,
      color: 'from-purple-500 to-pink-500',
      skills: ['AWS', 'GCP', 'Architecture', 'Security'],
      description: 'Designing cloud-native, scalable solutions',
      future: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="journey" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          DevOps Journey
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          My evolution from frontend to full stack to DevOps engineering
        </motion.p>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Horizontal Line */}
          <motion.div
            className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 via-violet-500 to-purple-500 rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ transformOrigin: 'left' }}
          />

          {/* Milestones */}
          <div className="relative grid grid-cols-4 gap-8 pt-32 pb-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Connecting Dot */}
                <motion.div
                  className={`absolute -top-32 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full ${
                    milestone.active 
                      ? 'bg-green-500 shadow-lg shadow-green-500/50' 
                      : milestone.future
                      ? 'bg-purple-500/50 border-2 border-purple-500 border-dashed'
                      : 'bg-cyan-500'
                  }`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: index * 0.2 + 0.5 }}
                  whileHover={{ scale: 1.5 }}
                >
                  {milestone.active && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-green-500"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>

                {/* Card */}
                <motion.div
                  className={`glass-card group cursor-pointer ${
                    milestone.active ? 'border-green-500/50' : milestone.future ? 'border-purple-500/30' : ''
                  }`}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  {/* Year Badge */}
                  <div className="absolute -top-4 left-4 px-4 py-1 bg-slate-900 border border-cyan-500/30 rounded-full">
                    <span className="text-cyan-400 font-mono text-sm font-bold">{milestone.year}</span>
                  </div>

                  {milestone.active && (
                    <div className="absolute -top-4 right-4 px-3 py-1 bg-green-500 rounded-full">
                      <span className="text-white text-xs font-bold">Now</span>
                    </div>
                  )}

                  {milestone.future && (
                    <div className="absolute -top-4 right-4 px-3 py-1 bg-purple-500/50 border border-purple-500 rounded-full">
                      <span className="text-purple-200 text-xs font-bold">Goal</span>
                    </div>
                  )}

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${milestone.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <milestone.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-1 text-center">{milestone.title}</h3>
                  <p className="text-sm text-cyan-400 mb-3 text-center">{milestone.subtitle}</p>
                  <p className="text-sm text-slate-400 mb-4 text-center">{milestone.description}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {milestone.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded border border-cyan-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative pl-16"
            >
              {/* Vertical Line */}
              {index < milestones.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-violet-500" />
              )}

              {/* Dot */}
              <motion.div
                className={`absolute left-3 top-6 w-6 h-6 rounded-full ${
                  milestone.active 
                    ? 'bg-green-500 shadow-lg shadow-green-500/50' 
                    : milestone.future
                    ? 'bg-purple-500/50 border-2 border-purple-500 border-dashed'
                    : 'bg-cyan-500'
                }`}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                {milestone.active && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-green-500"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>

              {/* Card */}
              <motion.div
                className={`glass-card ${
                  milestone.active ? 'border-green-500/50' : milestone.future ? 'border-purple-500/30' : ''
                }`}
                whileHover={{ x: 10 }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${milestone.color} flex items-center justify-center flex-shrink-0`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <milestone.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-cyan-400 font-mono text-sm">{milestone.year}</span>
                      {milestone.active && (
                        <span className="px-2 py-0.5 bg-green-500 rounded-full text-xs text-white font-bold">Now</span>
                      )}
                      {milestone.future && (
                        <span className="px-2 py-0.5 bg-purple-500/50 border border-purple-500 rounded-full text-xs text-purple-200 font-bold">Goal</span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white">{milestone.title}</h3>
                    <p className="text-sm text-cyan-400">{milestone.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-400 mb-4">{milestone.description}</p>

                <div className="flex flex-wrap gap-2">
                  {milestone.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded border border-cyan-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <div className="glass-card inline-block px-8 py-6">
            <div className="flex items-center gap-4 mb-4">
              <TrendingUp className="w-8 h-8 text-green-500" />
              <Rocket className="w-8 h-8 text-cyan-400 animate-float" />
            </div>
            <h3 className="text-2xl font-bold text-gradient mb-2">The Journey Continues...</h3>
            <p className="text-slate-400 max-w-md">
              Every day is a new opportunity to learn, build, and grow. Let's create something amazing together!
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Journey;


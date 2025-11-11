import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, Terminal, Cloud, Server, Code2, ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const roles = ['DevOps Engineer', 'Cloud Enthusiast', 'Full Stack Developer'];
  const [currentRole, setCurrentRole] = useState(0);
  
  useEffect(() => {
    let index = 0;
    const currentText = roles[currentRole];
    const interval = setInterval(() => {
      if (index <= currentText.length) {
        setDisplayText(currentText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [currentRole]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Mail, href: 'mailto:siraj@email.com', label: 'Email', color: 'hover:text-cyan-400' },
  ];

  const techIcons = [
    { icon: Terminal, label: 'DevOps', color: 'from-cyan-500 to-blue-500', delay: 0 },
    { icon: Cloud, label: 'Cloud', color: 'from-blue-500 to-violet-500', delay: 0.2 },
    { icon: Server, label: 'Infrastructure', color: 'from-violet-500 to-purple-500', delay: 0.4 },
    { icon: Code2, label: 'Development', color: 'from-purple-500 to-cyan-500', delay: 0.6 },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.2) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        {/* Floating Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-container relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              {/* Terminal-style greeting */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-cyan-500/30 rounded-full"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 font-mono text-sm">$ whoami</span>
              </motion.div>
              
              <motion.h1
                variants={itemVariants}
                className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl"
              >
                Hi, I'm{' '}
                <span className="text-gradient">Abdul Sirajudeen</span>
              </motion.h1>

              <motion.div
                variants={itemVariants}
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-300 h-12 flex items-center"
              >
                <span className="text-cyan-400 mr-2">&gt;</span>
                <span className="text-devops">{displayText}</span>
                <span className="animate-pulse ml-1">|</span>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-slate-400 text-lg max-w-xl leading-relaxed"
              >
                Bridging development, operations, and cloud automation to deliver scalable 
                digital experiences. Passionate about workflow automation, AI integration, and 
                cloud-native solutions.
              </motion.p>

              {/* Current Focus */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg"
              >
                <Cloud className="w-5 h-5 text-cyan-400 animate-pulse-slow" />
                <span className="text-sm text-slate-300">
                  Currently focused on <span className="font-semibold text-cyan-400">n8n Automation</span>, <span className="font-semibold text-blue-400">Vertex AI</span> & <span className="font-semibold text-violet-400">Cloud R&D</span>
                </span>
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </motion.a>
              
              <motion.a
                href="#projects"
                className="btn-secondary inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-lg bg-slate-900/50 hover:bg-slate-800 flex items-center justify-center border border-cyan-500/20 hover:border-cyan-500/50 transition-all ${social.color}`}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right - Terminal Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            {/* Floating Tech Icons */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {techIcons.map((tech, index) => (
                <motion.div
                  key={tech.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + tech.delay, type: "spring" }}
                  className="absolute z-0"
                  style={{
                    top: `${25 + (index % 2) * 50}%`,
                    left: `${(index % 2) * 70 + 15}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center shadow-lg backdrop-blur-sm group cursor-pointer`}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <tech.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <p className="text-center text-xs text-slate-400 mt-2 font-medium">{tech.label}</p>
                </motion.div>
              ))}

              {/* Central Terminal */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-dashed z-20"
              />
              
              <div className="absolute inset-16 glass-card flex flex-col items-center justify-center p-8 z-30">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(6, 182, 212, 0.3)',
                      '0 0 40px rgba(6, 182, 212, 0.6)',
                      '0 0 20px rgba(6, 182, 212, 0.3)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4"
                >
                  <Terminal className="w-12 h-12 text-white" />
                </motion.div>
                <div className="font-mono text-sm text-center space-y-1">
                  <p className="text-cyan-400">&gt; DevOps_Engineer</p>
                  <p className="text-slate-400">Status: <span className="text-green-400">Active</span></p>
                  <p className="text-slate-400">Mode: <span className="text-blue-400">Cloud Native</span></p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-400"
          >
            <span className="text-sm font-mono">scroll_down</span>
            <ArrowDown className="w-5 h-5 text-cyan-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

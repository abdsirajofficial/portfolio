import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Code2, Cloud, Rocket, Building2, GraduationCap } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const stats = [
    { icon: Briefcase, value: '1+', label: 'Years Experience', color: 'from-cyan-500 to-blue-500' },
    { icon: Code2, value: '15+', label: 'Projects Delivered', color: 'from-blue-500 to-violet-500' },
    { icon: Cloud, value: '10+', label: 'Cloud Deployments', color: 'from-violet-500 to-purple-500' },
    { icon: Rocket, value: '24/7', label: 'Uptime Focus', color: 'from-purple-500 to-cyan-500' },
  ];

  const journey = [
    {
      icon: Code2,
      title: 'Frontend Developer',
      period: '2023',
      description: 'Started with UI/UX design and modern frontend frameworks',
    },
    {
      icon: Rocket,
      title: 'Full Stack Developer',
      period: '2024',
      description: 'Expanded to backend development with Node.js and databases',
    },
    {
      icon: Cloud,
      title: 'DevOps Engineer',
      period: '2025',
      description: 'Now bridging development and operations with cloud solutions',
    },
  ];

  return (
    <section id="about" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          About Me
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          From code to cloud - my journey in tech
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left - Profile Card */}
          <motion.div
            variants={itemVariants}
            className="relative group"
          >
            <div className="glass-card p-8">
              {/* Profile Image Placeholder */}
              <div className="relative mb-6">
                <div className="aspect-square max-w-sm mx-auto rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/20 backdrop-blur-xl border border-cyan-500/30 flex items-center justify-center overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="text-center"
                  >
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-8xl">
                      👨‍💻
                    </div>
                  </motion.div>
                </div>
                
                {/* Status Badge */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm font-medium">Available for DevOps roles</span>
                  </div>
                </motion.div>
              </div>

              {/* Quick Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <Building2 className="w-5 h-5 text-cyan-400" />
                  <span><span className="text-cyan-400 font-semibold">Currently:</span> DevOps Engineer @ Digival IT Solutions</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                  <span><span className="text-blue-400 font-semibold">Education:</span> B.Tech in Information Technology</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Cloud className="w-5 h-5 text-violet-400" />
                  <span><span className="text-violet-400 font-semibold">Focus:</span> Automation (n8n), Vertex AI, Cloud Architecture R&D</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 border-4 border-cyan-500/30 rounded-full border-dashed"
            />
          </motion.div>

          {/* Right - Story */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4 text-slate-300">
              <h3 className="text-3xl font-bold text-gradient">Hey there! 👋</h3>
              
              <p className="text-lg leading-relaxed">
                I'm <span className="text-cyan-400 font-semibold">Abdul Sirajudeen S (Siraj)</span>, 
                a passionate technologist who loves building and scaling digital solutions.
              </p>

              <p className="leading-relaxed">
                My journey started with a fascination for creating beautiful user interfaces. 
                As I dove deeper into web development, I realized the importance of not just 
                building great applications, but also <span className="text-cyan-400 font-semibold">deploying, 
                monitoring, and scaling them effectively</span>.
              </p>

              <p className="leading-relaxed">
                This curiosity led me to DevOps - the perfect blend of development and operations. 
                I'm now focused on <span className="text-blue-400 font-semibold">Infrastructure as Code</span>, 
                <span className="text-violet-400 font-semibold"> CI/CD pipelines</span>, 
                <span className="text-cyan-400 font-semibold"> containerization</span>, and 
                <span className="text-blue-400 font-semibold"> cloud-native architectures</span>.
              </p>

              <p className="leading-relaxed">
                Currently working at <span className="text-cyan-400 font-semibold">Digival IT Solutions</span>, 
                where I'm actively automating workflows with <span className="text-blue-400 font-semibold">n8n</span>, 
                exploring <span className="text-violet-400 font-semibold">Vertex AI</span>, and conducting R&D on 
                cloud architecture solutions. Unofficially leading the team and driving automation initiatives 
                while learning AWS and GCP to become a Cloud Architect.
              </p>

              <div className="pt-4">
                <p className="text-cyan-400 font-mono text-sm">
                  $ echo "Let's build scalable, resilient systems together!"
                </p>
              </div>
            </div>

            {/* Journey Timeline - Compact */}
            <div className="space-y-4 pt-6">
              <h4 className="text-xl font-bold text-gradient">My Evolution</h4>
              <div className="space-y-3">
                {journey.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start gap-4 p-4 bg-slate-900/30 border border-cyan-500/20 rounded-lg hover:border-cyan-500/40 transition-all"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="font-semibold text-white">{step.title}</h5>
                        <span className="text-xs text-cyan-400 font-mono">{step.period}</span>
                      </div>
                      <p className="text-sm text-slate-400">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card text-center group cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all`}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </motion.div>
              <motion.h4
                className="text-4xl font-bold text-gradient mb-2"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.1 + 0.7 }}
              >
                {stat.value}
              </motion.h4>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;

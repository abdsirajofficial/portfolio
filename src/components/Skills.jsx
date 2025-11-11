import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cloud, Server, Code2, CheckCircle2 } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Cloud & Architecture',
      icon: Cloud,
      color: 'from-cyan-500 to-blue-500',
      skills: [
        'AWS',
        'GCP',
        'Vertex AI',
        'Cloud Storage',
        'Cloud Architecture',
        'Serverless',
        'Monitoring',
        'Security',
      ],
    },
    {
      title: 'DevOps & Automation',
      icon: Server,
      color: 'from-blue-500 to-violet-500',
      skills: [
        'n8n',
        'Docker',
        'Kubernetes',
        'Linux',
        'NGINX',
        'CI/CD',
        'GitHub Actions',
        'Terraform',
      ],
    },
    {
      title: 'Development',
      icon: Code2,
      color: 'from-violet-500 to-purple-500',
      skills: [
        'JavaScript',
        'React.js',
        'Node.js',
        'Express.js',
        'HTML/CSS',
        'TailwindCSS',
        'MongoDB',
        'Git',
      ],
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
    <section id="skills" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Skills & Expertise
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Technologies I use to build, deploy, and scale applications
        </motion.p>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass-card group"
            >
              {/* Category Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg mb-4 group-hover:shadow-xl group-hover:shadow-cyan-500/50 transition-all`}
                >
                  <category.icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gradient mb-2">{category.title}</h3>
                <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.05 }}
                    whileHover={{ x: 10, scale: 1.05 }}
                    className="flex items-center gap-3 p-3 bg-slate-800/30 hover:bg-slate-800/50 rounded-lg border border-cyan-500/10 hover:border-cyan-500/30 transition-all cursor-pointer group/item"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 group-hover/item:text-green-400 transition-colors flex-shrink-0" />
                    <span className="text-slate-300 group-hover/item:text-white font-medium transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          variants={itemVariants}
          className="mt-16 glass-card text-center p-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
              <span className="text-3xl">🚀</span>
            </div>
          </motion.div>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Always learning and evolving. Currently focused on 
            <span className="text-cyan-400 font-semibold"> workflow automation with n8n</span>, 
            <span className="text-blue-400 font-semibold"> Vertex AI integration</span>, and 
            <span className="text-violet-400 font-semibold"> cloud architecture R&D</span> for scalable solutions.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Container, Cloud, Brain, Database, Workflow } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'Workflow Automation with n8n',
      description: 'Building automated workflows for regular tasks, integrating various services and APIs to streamline operations.',
      icon: Workflow,
      tags: ['n8n', 'Automation', 'API Integration', 'Webhooks'],
      gradient: 'from-cyan-500 to-blue-500',
      highlights: [
        'Automated repetitive manual tasks',
        'Integrated multiple services seamlessly',
        'Reduced processing time significantly',
      ],
      type: 'Automation',
    },
    {
      title: 'Cloud Architecture R&D',
      description: 'Exploring and designing scalable cloud architecture solutions with focus on cost optimization, containerization, and auto-scaling infrastructure.',
      icon: Cloud,
      tags: ['AWS', 'GCP', 'Docker', 'NGINX', 'Architecture'],
      gradient: 'from-blue-500 to-violet-500',
      highlights: [
        'Cost optimization strategies research',
        'Container orchestration with Docker',
        'Auto-scaling infrastructure design',
      ],
      type: 'Cloud',
    },
    {
      title: 'Vertex AI Integration & R&D',
      description: 'Conducting research and development on Vertex AI capabilities, exploring machine learning model deployment and integration.',
      icon: Brain,
      tags: ['Vertex AI', 'GCP', 'ML', 'AI Integration'],
      gradient: 'from-violet-500 to-purple-500',
      highlights: [
        'AI/ML model exploration',
        'API integration research',
        'Cloud-based ML solutions',
      ],
      type: 'AI/ML',
    },
    {
      title: 'OBE Software (Final Year Project)',
      description: 'Comprehensive Outcome-Based Education software that replaced Excel sheets, reducing processing time by 70%.',
      icon: Database,
      tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
      gradient: 'from-purple-500 to-pink-500',
      highlights: [
        'Reduced processing time by 70%',
        'Full-stack CRUD operations',
        'Department & institution level tracking',
      ],
      type: 'Full Stack',
      link: '#',
    },
    {
      title: 'Smart Investment Plan',
      description: 'Investment platform with web admin interface and mobile app for investors, built with modern tech stack.',
      icon: Database,
      tags: ['React.js', 'Tailwind CSS', 'Supabase', 'Mobile App'],
      gradient: 'from-pink-500 to-red-500',
      highlights: [
        'Responsive admin dashboard',
        'Secure data handling with Supabase',
        'Mobile app integration',
      ],
      type: 'Full Stack',
      link: 'https://smartinvestmentplan.com/',
      githubLink: '#',
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing projects, skills, and experiences with modern design and smooth animations.',
      icon: Container,
      tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      gradient: 'from-red-500 to-orange-500',
      highlights: [
        'Modern cyber-themed design',
        'Smooth Framer Motion animations',
        'Fully responsive layout',
      ],
      type: 'Frontend',
      link: 'https://abdsirajofficial.github.io/portfolio/',
      githubLink: 'https://github.com/abdsirajofficial',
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
    <section id="projects" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Featured Projects
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Building scalable applications from development to deployment
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-card h-full flex flex-col">
                {/* Header */}
                <div className="relative mb-4">
                  <div className={`h-2 w-full bg-gradient-to-r ${project.gradient} rounded-t-xl`} />
                  
                  <div className="flex items-start justify-between mt-4">
                    <motion.div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <project.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    
                    <div className="flex gap-2">
                      <span className="px-3 py-1 text-xs bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-full font-medium">
                        {project.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                    {project.title}
                  </h3>
                  
                  
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-4">
                    {project.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-cyan-400 mt-1">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 text-xs bg-slate-800/50 border border-cyan-500/20 rounded text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Links */}
                {(project.link || project.githubLink) && (
                  <div className="flex gap-3 mt-auto pt-4 border-t border-cyan-500/10">
                    {project.link && (
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-cyan-400 text-sm font-medium flex items-center justify-center gap-2 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        View
                      </motion.a>
                    )}
                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600 rounded-lg text-slate-300 text-sm font-medium flex items-center justify-center gap-2 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    )}
                  </div>
                )}

                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/abdsirajofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;

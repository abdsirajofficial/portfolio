import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Server, Code2, Cloud, Wrench, Rocket, Shield } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Server,
      title: 'DevOps Consulting',
      description: 'End-to-end DevOps solutions to streamline your development and deployment pipeline.',
      features: [
        'CI/CD Pipeline Setup',
        'Docker & Kubernetes',
        'Infrastructure as Code',
        'Monitoring & Logging',
        'Security Best Practices',
        'Performance Optimization',
      ],
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Code2,
      title: 'Full Stack Development',
      description: 'Building scalable, high-performance web applications from frontend to backend.',
      features: [
        'React.js Development',
        'Node.js & Express APIs',
        'Database Design (MySQL, MongoDB)',
        'Responsive UI/UX',
        'RESTful API Integration',
        'State Management',
      ],
      gradient: 'from-blue-500 to-violet-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Architecting and deploying cloud-native applications on AWS and GCP platforms.',
      features: [
        'AWS & GCP Deployment',
        'Cloud Architecture Design',
        'Serverless Solutions',
        'Cost Optimization',
        'Auto-scaling Setup',
        'Cloud Storage Solutions',
      ],
      gradient: 'from-violet-500 to-purple-500',
    },
  ];

  const additionalServices = [
    { 
      icon: Wrench, 
      title: 'System Optimization', 
      description: 'Performance tuning and optimization',
      color: 'text-cyan-400',
    },
    { 
      icon: Rocket, 
      title: 'Rapid Deployment', 
      description: 'Fast and reliable deployments',
      color: 'text-blue-400',
    },
    { 
      icon: Shield, 
      title: 'Security Audit', 
      description: 'Security best practices implementation',
      color: 'text-violet-400',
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Services
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Comprehensive solutions from code to cloud
        </motion.p>

        {/* Main Services */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card group relative overflow-hidden h-full"
            >
              {/* Animated Background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 shadow-lg group-hover:shadow-xl`}
                >
                  <service.icon className="w-10 h-10 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all">
                  {service.title}
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.2 + featureIndex * 0.1 }}
                      className="flex items-center gap-3 text-slate-300"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      <span className="text-sm">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Animated Border */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  style={{ originX: 0 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services Grid */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold text-center text-gradient mb-8">
            Additional Expertise
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card text-center group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 border-2 border-cyan-500/30 mb-4 group-hover:border-cyan-500/60 transition-all"
                >
                  <service.icon className={`w-8 h-8 ${service.color} group-hover:scale-110 transition-transform`} />
                </motion.div>
                <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-gradient transition-all">
                  {service.title}
                </h4>
                <p className="text-slate-400 text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 glass-card p-8 md:p-12 text-center relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              backgroundSize: '200% 200%',
            }}
          />
          
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <h3 className="text-3xl font-bold text-gradient mb-4">
              Let's Build Something Amazing
            </h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto text-lg">
              Ready to take your project from development to deployment? I'm here to help you 
              build scalable, reliable, and high-performance solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Rocket className="w-5 h-5" />
                Start a Project
              </motion.a>
              
              <motion.a
                href="mailto:sirajcsc2000@gmail.com"
                className="btn-secondary inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule a Call
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Services;

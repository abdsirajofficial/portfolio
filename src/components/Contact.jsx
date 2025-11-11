import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Globe, Terminal } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (integrate with EmailJS or your backend)
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
    alert('Message sent successfully! I\'ll get back to you soon.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'sirajcsc2000@gmail.com',
      href: 'mailto:sirajcsc2000@gmail.com',
      color: 'text-cyan-400',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 81442 28909',
      href: 'tel:+918144228909',
      color: 'text-blue-400',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Kallakurichi, Tamil Nadu, India',
      href: '#',
      color: 'text-violet-400',
    },
  ];

  const socialLinks = [
    { 
      icon: Github, 
      href: 'https://github.com/abdsirajofficial', 
      label: 'GitHub', 
      color: 'hover:text-white hover:border-white' 
    },
    { 
      icon: Linkedin, 
      href: 'https://linkedin.com/in/abdsiraj', 
      label: 'LinkedIn', 
      color: 'hover:text-blue-400 hover:border-blue-400' 
    },
    { 
      icon: Globe, 
      href: 'https://behance.net/abdsiraj', 
      label: 'Behance', 
      color: 'hover:text-violet-400 hover:border-violet-400' 
    },
    { 
      icon: Terminal, 
      href: 'https://abdsirajofficial.github.io/portfolio', 
      label: 'Portfolio', 
      color: 'hover:text-cyan-400 hover:border-cyan-400' 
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
    <section id="contact" className="section-container" ref={ref}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Get In Touch
        </motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Let's discuss how we can work together on your next project
        </motion.p>

        <div className="max-w-4xl mx-auto">
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gradient mb-2">Send Me a Message</h3>
                <p className="text-slate-400 text-sm">Fill out the form below and I'll get back to you ASAP</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                    <span className="text-cyan-400 font-mono">$</span> Your Name
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all font-mono"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                    <span className="text-cyan-400 font-mono">$</span> Your Email
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all font-mono"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <span className="text-cyan-400 font-mono">$</span> Your Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-cyan-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none font-mono"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary w-full inline-flex items-center justify-center gap-2 text-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5" />
                <span className="font-mono">send_message()</span>
              </motion.button>

              <p className="text-xs text-slate-400 text-center font-mono">
                // I typically respond within 24 hours
              </p>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

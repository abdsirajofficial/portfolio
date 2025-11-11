import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Heart, ArrowUp, Github, Linkedin, Globe, Terminal, Mail } from 'lucide-react';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/abdsirajofficial', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/abdsiraj', label: 'LinkedIn' },
    { icon: Globe, href: 'https://behance.net/abdsiraj', label: 'Behance' },
    { icon: Terminal, href: 'https://abdsirajofficial.github.io/portfolio', label: 'Portfolio' },
    { icon: Mail, href: 'mailto:sirajcsc2000@gmail.com', label: 'Email' },
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'DevOps Journey', href: '#journey' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-cyan-500/20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/20 to-transparent pointer-events-none" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      <div className="section-container relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Terminal className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-950"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <span className="font-display font-bold text-xl text-gradient block">AbdSiraj</span>
                <span className="text-[10px] text-cyan-400 font-mono tracking-wider">DevOps Engineer</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              DevOps Engineer passionate about building and scaling 
              cloud-native applications. Currently at <span className="text-cyan-400 font-semibold">Digival IT Solutions</span>.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-900/50 hover:bg-slate-800 flex items-center justify-center border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-cyan-400" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400 font-mono">$</span> Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">▹</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400 font-mono">$</span> Get in Touch
            </h3>
            <div className="space-y-3">
              <a 
                href="mailto:sirajcsc2000@gmail.com"
                className="block text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span className="text-xs text-slate-500 block mb-1 font-mono">Email:</span>
                sirajcsc2000@gmail.com
              </a>
              <a 
                href="tel:+918144228909"
                className="block text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <span className="text-xs text-slate-500 block mb-1 font-mono">Phone:</span>
                +91 81442 28909
              </a>
              <div className="text-slate-300">
                <span className="text-xs text-slate-500 block mb-1 font-mono">Location:</span>
                Kallakurichi, Tamil Nadu
              </div>
            </div>

            {/* Status Badge */}
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-green-400 font-semibold text-sm">Available for hire</p>
                  <p className="text-green-300/70 text-xs">DevOps & Cloud roles</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyan-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-400 text-sm text-center md:text-left font-mono"
            >
              © {new Date().getFullYear()} <span className="text-cyan-400 font-semibold">Abdul Sirajudeen S</span>. 
              All rights reserved.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-400 text-sm flex items-center gap-2 font-mono"
            >
              Built with <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" /> using 
              <span className="text-cyan-400">Vite + React + Tailwind + Framer Motion</span>
            </motion.p>
          </div>

          {/* Tech Stack Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-6 text-center"
          >
            <p className="text-xs text-slate-500 font-mono">
              $ echo "Designed & Developed by Siraj | DevOps Engineer @ Digival IT Solutions"
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0,
        }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/50 z-40 border border-cyan-400/50"
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </motion.button>
    </footer>
  );
};

export default Footer;

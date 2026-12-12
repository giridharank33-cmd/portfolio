import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Mail, Terminal, GraduationCap, Code2, MapPin } from 'lucide-react';

const roles = [
  'Machine Learning Engineer',
  'AI Engineer',
  'Python Developer'
];

const stats = [
  { label: 'Degree', value: 'BCA', icon: GraduationCap, color: 'text-neon-cyan' },
  { label: 'Graduation', value: '2026', icon: Code2, color: 'text-neon-blue' },
  { label: 'Score', value: '74%', icon: Terminal, color: 'text-neon-indigo' },
  { label: 'Based in', value: 'Chennai', icon: MapPin, color: 'text-neon-violet' },
];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pt-24 pb-12 overflow-hidden z-10">
      
      {/* Radiant glow overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-neon-indigo/10 rounded-full glow-glow" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-neon-cyan/80 rounded-full glow-glow" />
      
      <div className="w-full max-w-5xl text-center flex flex-col items-center">
        
        {/* Terminal/AI greeting badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-dark-border bg-dark-surface/40 backdrop-blur-md mb-8 text-xs font-mono text-slate-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>open_to: entry-level roles</span>
          <span className="text-slate-500">|</span>
          <span className="text-neon-cyan">v2.4.0-prod</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white mb-4"
        >
          Giridharan K
        </motion.h1>

        {/* Rotating Role animation */}
        <div className="h-12 md:h-16 flex items-center justify-center mb-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={roles[roleIndex]}
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="text-2xl md:text-4xl font-display font-semibold bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-indigo bg-clip-text text-transparent"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl font-sans font-medium text-slate-200 max-w-3xl leading-relaxed mb-6"
        >
          Machine Learning Engineer (Fresher) | Python | GenAI & RAG
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-400 max-w-2xl text-base md:text-lg leading-relaxed mb-10 font-light"
        >
          BCA graduate building practical machine learning and generative AI projects. I work with Python, SQL, scikit-learn, and RAG tools, and I’m seeking an entry-level Machine Learning Engineer or AI Engineer role.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-16 z-20"
        >
          <a
            href="/Giridharan_K_Resume.docx"
            download
            className="btn-primary"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </a>
          
          <button
            onClick={() => handleScroll('projects')}
            className="btn-secondary"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 text-neon-cyan" />
          </button>
          
          <button
            onClick={() => handleScroll('contact')}
            className="btn-secondary"
          >
            <Mail className="w-4 h-4 text-neon-violet" />
            <span>Contact Me</span>
          </button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="backdrop-blur-md bg-dark-card/45 border border-dark-border/50 rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-neon-indigo/30 hover:bg-dark-card/75"
              >
                <Icon className={`w-5 h-5 mb-2 ${stat.color}`} />
                <span className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-400 mt-1 font-light">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

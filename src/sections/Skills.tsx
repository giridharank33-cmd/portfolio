import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { Terminal, Brain, Database, Cpu } from 'lucide-react';

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming & Tools',
    icon: Terminal,
    color: 'border-neon-cyan/30 hover:border-neon-cyan/60 text-neon-cyan',
    skills: ['Python', 'SQL', 'PostgreSQL', 'pgAdmin', 'Git', 'GitHub']
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: Brain,
    color: 'border-neon-indigo/30 hover:border-neon-indigo/60 text-neon-indigo',
    skills: ['Supervised Learning', 'Linear Regression', 'Logistic Regression', 'Decision Tree', 'Random Forest', 'KNN', 'SVM', 'Naive Bayes', 'Scikit-learn', 'Data Preprocessing', 'Model Evaluation']
  },
  {
    id: 'genai',
    title: 'Generative AI & RAG',
    icon: Brain,
    color: 'border-neon-violet/30 hover:border-neon-violet/60 text-neon-violet',
    skills: ['LLMs', 'Retrieval-Augmented Generation', 'LangChain', 'ChromaDB', 'Vector Databases', 'Embeddings', 'Streamlit', 'PyPDF']
  },
  {
    id: 'data',
    title: 'Data Analysis',
    icon: Database,
    color: 'border-neon-pink/30 hover:border-neon-pink/60 text-neon-pink',
    skills: ['Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Cleaning', 'Data Visualization', 'Matplotlib', 'Excel']
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & Vision',
    icon: Cpu,
    color: 'border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400',
    skills: ['PyTorch (basics)', 'Computer Vision (basics)']
  }
];

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories = activeTab === 'all' 
    ? skillCategories 
    : skillCategories.filter(c => c.id === activeTab);

  return (
    <section id="skills" className="py-20 px-6 relative z-10 bg-dark-bg/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Technical Skills"
          title="Tools I Work With"
          subtitle="Skills and technologies from my coursework and hands-on projects."
        />

        {/* Tab filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeTab === 'all'
                ? 'bg-neon-indigo/25 text-white border border-neon-indigo/55'
                : 'bg-dark-surface/40 border border-dark-border text-slate-400 hover:text-white hover:bg-dark-surface/80'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((c) => {
            return (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === c.id
                    ? 'bg-neon-indigo/25 text-white border border-neon-indigo/55'
                    : 'bg-dark-surface/40 border border-dark-border text-slate-400 hover:text-white hover:bg-dark-surface/80'
                }`}
              >
                <span>{c.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <GlassCard
                key={category.id}
                delay={index * 0.05}
                className={`flex flex-col h-full border ${category.color} group`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-dark-border/40">
                  <div className={`p-2 rounded-lg bg-dark-bg/60`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills tags list */}
                <div className="flex flex-wrap gap-2 flex-grow">
                  {category.skills.map((skill, si) => (
                    <motion.span
                      key={si}
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: si * 0.02 }}
                      className="px-3 py-1.5 text-xs font-mono bg-dark-bg/40 text-slate-300 rounded-lg border border-dark-border/55 hover:border-neon-indigo/35 hover:text-white transition-all duration-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

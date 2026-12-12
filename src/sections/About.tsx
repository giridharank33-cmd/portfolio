import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { Brain, BarChart3, Code2, Sparkles, Terminal } from 'lucide-react';

const pillars = [
  {
    title: 'Machine Learning',
    desc: 'Supervised learning with regression, classification, decision trees, random forests, KNN, SVM, and Naive Bayes.',
    icon: Brain,
    color: 'text-neon-cyan',
    bgColor: 'bg-neon-cyan/10'
  },
  {
    title: 'Generative AI & RAG',
    desc: 'Building a PDF question-answering application with LangChain, embeddings, ChromaDB, and Streamlit.',
    icon: Sparkles,
    color: 'text-neon-indigo',
    bgColor: 'bg-neon-indigo/10'
  },
  {
    title: 'Data Analysis',
    desc: 'Cleaning and exploring datasets with Pandas and NumPy, and visualizing findings with Matplotlib and Excel.',
    icon: BarChart3,
    color: 'text-neon-violet',
    bgColor: 'bg-neon-violet/10'
  },
  {
    title: 'Programming',
    desc: 'Using Python and SQL (PostgreSQL) to prepare data, explore problems, and build machine learning projects.',
    icon: Code2,
    color: 'text-neon-pink',
    bgColor: 'bg-neon-pink/10'
  },
  {
    title: 'Deep Learning & Vision',
    desc: 'Developing foundational knowledge of PyTorch and computer vision.',
    icon: Brain,
    color: 'text-neon-blue',
    bgColor: 'bg-neon-blue/10'
  },
  {
    title: 'Developer Tools',
    desc: 'Working with Git and GitHub to manage and share project code.',
    icon: Terminal,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10'
  }
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="About Me"
          title="Learning by Building"
          subtitle="A BCA graduate focused on machine learning, data analysis, and generative AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Bio text column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <GlassCard hoverEffect={false} className="h-full flex flex-col justify-between">
              <div>
                {/* Profile Photo Header */}
                <div className="flex flex-col sm:flex-row gap-5 items-center mb-6 pb-6 border-b border-dark-border/30">
                  <div className="relative shrink-0 group">
                    {/* Pulsing neon glowing ring behind avatar */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan to-neon-indigo rounded-full blur opacity-65 group-hover:opacity-100 transition duration-500 animate-pulse" />
                    
                    {/* Inner bezel border */}
                    <div className="relative p-[2px] bg-dark-bg rounded-full">
                      <img 
                        src="/image_giri.jpeg"
                        alt="Giridharan K"
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  
                  <div className="text-center sm:text-left flex flex-col gap-1.5">
                    <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                      Aspiring Engineer
                    </span>
                    <h3 className="text-2xl font-display font-extrabold text-white tracking-tight leading-none">
                      Giridharan K
                    </h3>
                    <p className="text-xs font-mono text-neon-cyan">
                      Machine Learning Engineer (Fresher)
                    </p>
                    <div className="mt-1 flex items-center justify-center sm:justify-start gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[11px] font-medium text-emerald-400/90 font-mono">
                        Open to Entry-Level Roles
                      </span>
                    </div>
                  </div>
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-3 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-neon-cyan" />
                  <span>About Giridharan</span>
                </h4>
                
                <p className="text-slate-300 leading-relaxed font-light mb-4 text-sm">
                  I am a <strong className="text-white font-medium">BCA graduate (2026)</strong> seeking an entry-level Machine Learning Engineer or AI Engineer role.
                </p>
                <p className="text-slate-300 leading-relaxed font-light mb-4 text-sm">
                  My hands-on projects cover regression, classification, and a Retrieval-Augmented Generation (RAG) application. I enjoy turning data and machine learning concepts into useful, understandable tools.
                </p>
                <p className="text-slate-300 leading-relaxed font-light text-sm">
                  I work with Python, SQL, Pandas, NumPy, and scikit-learn, and I am currently building with LangChain while strengthening my PyTorch and computer vision fundamentals.
                </p>
              </div>

              {/* Status footer inside card */}
              <div className="mt-8 pt-4 border-t border-dark-border/40 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Location: Porur, Chennai</span>
                <span className="text-neon-cyan">BCA | 2026</span>
              </div>
            </GlassCard>
          </div>

          {/* Pillars grid column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <GlassCard
                  key={index}
                  delay={index * 0.05}
                  className="flex flex-col h-full hover:border-neon-cyan/20 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2.5 rounded-lg ${pillar.bgColor} ${pillar.color} transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-display font-semibold text-white group-hover:text-neon-cyan transition-colors duration-300">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-400 font-light leading-relaxed flex-grow">
                    {pillar.desc}
                  </p>
                </GlassCard>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

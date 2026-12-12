import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { ArrowUpRight, BarChart3, Heart, MessageSquare } from 'lucide-react';

const projects = [
  {
    title: 'RAG PDF Question-Answering System',
    status: 'In Progress',
    description:
      'Building an end-to-end application that lets users upload a PDF and ask questions about its content.',
    details: [
      'Extracts PDF text with PyPDF and prepares chunks for retrieval.',
      'Uses embeddings and ChromaDB similarity search to find relevant context.',
      'Connects retrieval with LLM answer generation in a Streamlit interface.'
    ],
    technologies: ['Python', 'LangChain', 'ChromaDB', 'Streamlit', 'PyPDF'],
    icon: MessageSquare,
    accent: 'text-neon-cyan',
    badge: 'border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan'
  },
  {
    title: 'Big Mart Sales Prediction',
    description:
      'A regression project that predicts item-level outlet sales from retail data, with a reported score of 78.6%.',
    details: [
      'Cleaned data, handled missing values, and encoded categorical features.',
      'Trained and compared multiple regression models.',
      'Evaluated model performance using standard metrics.'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    icon: BarChart3,
    accent: 'text-neon-indigo',
    badge: ''
  },
  {
    title: 'Heart Disease Prediction',
    description:
      'A classification project exploring machine learning models for predicting heart disease from patient health data.',
    details: [
      'Compared Logistic Regression, KNN, Decision Tree, Random Forest, SVM, and Gaussian Naive Bayes.',
      'Logistic Regression performed best among the models tested.'
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
    icon: Heart,
    accent: 'text-neon-violet',
    badge: ''
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Projects"
          title="Learning Through Practical Projects"
          subtitle="Machine learning and generative AI work from my hands-on experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <GlassCard
                key={project.title}
                delay={index * 0.05}
                className="flex flex-col h-full border-dark-border/80 hover:border-neon-indigo/35"
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className={`p-3 rounded-xl bg-dark-bg/60 ${project.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {project.status && (
                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-mono uppercase ${project.badge}`}>
                      {project.status}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-display font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {project.description}
                </p>

                <ul className="space-y-2.5 mb-6 flex-grow">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${project.accent.replace('text-', 'bg-')}`} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-dark-border/40">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-3">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="px-2.5 py-1 text-[11px] font-mono bg-dark-bg/50 text-slate-300 rounded-lg border border-dark-border/50"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        <a
          href="https://github.com/giridharank33-cmd"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 mx-auto w-fit inline-flex items-center gap-2 text-sm text-slate-300 hover:text-neon-cyan transition-colors"
        >
          Explore my GitHub profile
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

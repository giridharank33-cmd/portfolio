import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { Award, BookOpenCheck } from 'lucide-react';

const certifications = [
  {
    title: 'Advanced Data Science with Python',
    provider: ''
  },
  {
    title: 'Python for Beginners and SQL for Data Analysis',
    provider: 'Simplilearn · October 2026'
  },
  {
    title: 'Oracle Database Foundation',
    provider: 'ADROIT, Naan Mudhalvan, TNSDC · November 2025'
  },
  {
    title: 'Foundation of Coding with Python',
    provider: 'Infosys Springboard, Naan Mudhalvan, TNSDC · October 2025'
  }
];

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 px-6 relative z-10 bg-dark-bg/20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Certifications"
          title="Learning & Credentials"
          subtitle="Courses and certifications listed in my resume."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((certification) => (
            <GlassCard key={certification.title} className="flex items-start gap-4 border-dark-border/80">
              <div className="p-3 bg-neon-cyan/10 rounded-xl text-neon-cyan shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white leading-snug">
                  {certification.title}
                </h3>
                {certification.provider && (
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    <BookOpenCheck className="w-4 h-4 inline mr-1.5 text-neon-violet align-[-3px]" />
                    {certification.provider}
                  </p>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

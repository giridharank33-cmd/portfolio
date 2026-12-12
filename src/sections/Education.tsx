import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Education"
          title="Building My Foundation"
          subtitle="My academic background and foundation in computer applications."
        />

        <GlassCard className="max-w-3xl mx-auto border-neon-cyan/20">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neon-cyan/10 rounded-xl text-neon-cyan shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="mt-2 text-slate-300">
                  Arignar Anna Government Arts College
                </p>
                <p className="text-sm text-slate-400">
                  Affiliated to Thiruvalluvar University
                </p>
              </div>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="inline-flex items-center gap-2 text-sm text-slate-300">
                <Calendar className="w-4 h-4 text-neon-violet" />
                2026
              </span>
              <p className="mt-2 text-neon-cyan font-display font-bold">74%</p>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-dark-border/40 text-sm text-slate-400 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-neon-violet" />
            Chennai, Tamil Nadu
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

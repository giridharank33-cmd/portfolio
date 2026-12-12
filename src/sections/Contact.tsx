import { SectionHeader } from '../components/UI/SectionHeader';
import { GlassCard } from '../components/UI/GlassCard';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../components/UI/BrandIcons';

const contactDetails = [
  {
    label: 'Email',
    value: 'giridharank33@gmail.com',
    href: 'mailto:giridharank33@gmail.com',
    icon: Mail,
    color: 'text-neon-cyan',
    bgColor: 'bg-neon-cyan/10'
  },
  {
    label: 'Phone',
    value: '8072804485',
    href: 'tel:+918072804485',
    icon: Phone,
    color: 'text-neon-indigo',
    bgColor: 'bg-neon-indigo/10'
  },
  {
    label: 'Location',
    value: 'Porur, Chennai, Tamil Nadu',
    icon: MapPin,
    color: 'text-neon-violet',
    bgColor: 'bg-neon-violet/10'
  }
];

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/giridharan-k-79b60a2a5',
    icon: LinkedinIcon
  },
  {
    name: 'GitHub',
    url: 'https://github.com/giridharank33-cmd',
    icon: GithubIcon
  }
];

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Contact"
          title="Let’s Connect"
          subtitle="I’m looking for an entry-level Machine Learning Engineer or AI Engineer opportunity."
        />

        <GlassCard hoverEffect={false} className="max-w-3xl mx-auto border-dark-border/80">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              Giridharan K
            </h3>
            <p className="text-sm text-slate-400">
              Open to connecting about machine learning, AI, and entry-level roles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              const content = (
                <>
                  <span className={`p-2.5 rounded-lg ${detail.bgColor} ${detail.color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                      {detail.label}
                    </span>
                    <span className="text-slate-200 text-sm font-medium">{detail.value}</span>
                  </span>
                </>
              );

              return detail.href ? (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="flex items-center gap-4 p-3.5 bg-dark-bg/40 rounded-xl border border-dark-border/40 hover:border-neon-indigo/35 transition-all duration-300"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={detail.label}
                  className="flex items-center gap-4 p-3.5 bg-dark-bg/40 rounded-xl border border-dark-border/40"
                >
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-dark-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              Find me online
            </span>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 border border-dark-border/50 bg-dark-bg/60 rounded-xl text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all duration-300 flex items-center gap-2 text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

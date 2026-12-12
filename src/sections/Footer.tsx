import { GithubIcon, LinkedinIcon } from '../components/UI/BrandIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-dark-border/60 bg-dark-bg/60 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <span className="font-display font-bold text-white text-lg tracking-tight">
            Giridharan<span className="text-neon-cyan">.dev</span>
          </span>
          <p className="text-xs text-slate-500 mt-2 font-light">
            &copy; {currentYear} Giridharan K
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-xs font-mono text-slate-400">
          {[
            ['ABOUT', 'about'],
            ['SKILLS', 'skills'],
            ['EDUCATION', 'education'],
            ['PROJECTS', 'projects'],
            ['CONTACT', 'contact']
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => handleScroll(id)}
              className="hover:text-neon-cyan transition-colors"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-4 text-slate-400">
          <a
            href="https://www.linkedin.com/in/giridharan-k-79b60a2a5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-neon-cyan transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/giridharank33-cmd"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-neon-cyan transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

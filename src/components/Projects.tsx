import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, Star } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Akatsuki Draft',
    subtitle: 'Blogging Platform',
    desc: 'A full-featured blogging platform where thoughts become stories. Features a rich writing room, post management, vault archive, categorization, likes, and real-time previews. Built with a dark, immersive UI inspired by the Akatsuki aesthetic.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Context API'],
    github: 'https://github.com/Rohitbhamare005',
    live: 'https://github.com/Rohitbhamare005',
    featured: true,
    gradient: 'from-[#ff5740] to-[#ff8a70]',
    emoji: '🔥',
    stats: { stars: 12, forks: 3 },
  },
  {
    title: 'Portfolio v1',
    subtitle: 'Personal Website',
    desc: 'A previous iteration of my personal portfolio showcasing my work, skills, and journey as a developer. Clean, minimal design with smooth animations.',
    tags: ['React', 'CSS', 'Vite'],
    github: 'https://github.com/Rohitbhamare005',
    live: 'https://github.com/Rohitbhamare005',
    featured: false,
    gradient: 'from-purple-500 to-pink-500',
    emoji: '🎨',
    stats: { stars: 5, forks: 1 },
  },
  {
    title: 'Open Source Projects',
    subtitle: 'Community Contributions',
    desc: 'Various open source contributions and experimental projects exploring new technologies, patterns, and developer tooling. Check my GitHub for the full collection.',
    tags: ['JavaScript', 'TypeScript', 'React', 'Node.js'],
    github: 'https://github.com/Rohitbhamare005',
    live: 'https://github.com/Rohitbhamare005',
    featured: false,
    gradient: 'from-cyan-500 to-blue-500',
    emoji: '⚡',
    stats: { stars: 8, forks: 2 },
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.proj-card').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#ff5740] font-mono text-sm tracking-widest">03.</span>
          <span className="text-white/20 text-sm tracking-widest uppercase">Projects</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#ff574022] to-transparent" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">
            Things I've <br />
            <span className="gradient-text">built.</span>
          </h2>
          <a
            href="https://github.com/Rohitbhamare005"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 text-sm font-mono hover:text-[#ff5740] transition-colors duration-300 shrink-0"
          >
            View all on GitHub →
          </a>
        </div>

        {/* Featured project */}
        {PROJECTS.filter(p => p.featured).map((project, i) => (
          <div
            key={i}
            className="proj-card mb-8 glow-border bg-gradient-to-br from-[#ff57400a] to-[#1a0808] border border-[#ff574033] rounded-3xl p-8 md:p-12 relative overflow-hidden group card-hover"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            onMouseEnter={() => setHovered(-1)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5740] opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity duration-500 -translate-y-1/2 translate-x-1/2" />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{project.emoji}</span>
                  <div>
                    <div className="text-[#ff5740] text-xs font-mono tracking-widest uppercase mb-1">Featured Project</div>
                    <h3 className="text-3xl font-black text-white">{project.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-white/30 font-medium mb-4">{project.subtitle}</p>
                <p className="text-white/55 leading-relaxed mb-6 max-w-xl">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono text-[#ff5740] border border-[#ff574033] rounded-full bg-[#ff574009]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors duration-300"
                  >
                    <Github size={16} /> Source Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#ff5740] hover:text-white text-sm transition-colors duration-300"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>

              {/* Stats card */}
              <div className="flex flex-row md:flex-col gap-4 shrink-0">
                <div className="px-5 py-4 bg-[#ff574011] border border-[#ff574022] rounded-2xl text-center">
                  <div className="flex items-center gap-1.5 text-[#ff5740] font-bold text-lg">
                    <Star size={16} fill="currentColor" />
                    {project.stats.stars}
                  </div>
                  <div className="text-white/30 text-xs mt-0.5">Stars</div>
                </div>
                <div className="px-5 py-4 bg-[#ff574011] border border-[#ff574022] rounded-2xl text-center">
                  <div className="text-[#ff5740] font-bold text-lg">{project.stats.forks}</div>
                  <div className="text-white/30 text-xs mt-0.5">Forks</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.filter(p => !p.featured).map((project, i) => (
            <div
              key={i}
              className="proj-card glow-border bg-[#ff57400a] border border-[#ff574022] rounded-2xl p-7 card-hover group relative overflow-hidden"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff574008] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{project.emoji}</span>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="text-white/30 hover:text-[#ff5740] transition-colors duration-300">
                      <Github size={18} />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className="text-white/30 hover:text-[#ff5740] transition-colors duration-300">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#ff5740] transition-colors duration-300 mb-1">
                  {project.title}
                </h3>
                <p className="text-white/30 text-xs font-medium mb-3">{project.subtitle}</p>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono text-white/40 border border-white/10 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

const SKILL_CATEGORIES = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 82 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'JavaScript (ES2023)', level: 87 },
      { name: 'HTML & CSS', level: 95 },
    ],
  },
  {
    category: 'Tools & Ecosystem',
    skills: [
      { name: 'Vite', level: 85 },
      { name: 'Git & GitHub', level: 88 },
      { name: 'React Router', level: 85 },
      { name: 'REST APIs / Axios', level: 80 },
      { name: 'Vercel / Deployment', level: 78 },
    ],
  },
  {
    category: 'Currently Learning',
    skills: [
      { name: 'Node.js & Express', level: 60 },
      { name: 'PostgreSQL', level: 55 },
      { name: 'Docker', level: 40 },
      { name: 'Next.js', level: 65 },
      { name: 'System Design', level: 50 },
    ],
  },
];

const TECH_ICONS = [
  'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3',
  'Tailwind', 'Vite', 'Git', 'GitHub', 'Node.js',
  'Vercel', 'VS Code', 'Figma', 'REST API', 'Axios',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-bar-fill').forEach(el => {
              const htmlEl = el as HTMLElement;
              const target = htmlEl.dataset.level || '0';
              htmlEl.style.width = target + '%';
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (barsRef.current) observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#ff5740] font-mono text-sm tracking-widest">04.</span>
          <span className="text-white/20 text-sm tracking-widest uppercase">Skills</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#ff574022] to-transparent" />
        </div>

        <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-16">
          My <span className="gradient-text">toolkit.</span>
        </h2>

        {/* Scrolling tech marquee */}
        <div className="relative overflow-hidden mb-20 py-4">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#090606] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090606] to-transparent z-10" />
          <div className="flex gap-4 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
            {[...TECH_ICONS, ...TECH_ICONS].map((tech, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff574009] border border-[#ff574022] rounded-full text-white/40 text-sm font-mono shrink-0 hover:text-[#ff5740] hover:border-[#ff574044] transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>

        {/* Skill bars */}
        <div ref={barsRef} className="grid md:grid-cols-3 gap-12">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.category}>
              <h3 className="text-lg font-bold text-white/70 mb-6 font-mono">{cat.category}</h3>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-white/60">{skill.name}</span>
                      <span className="text-xs font-mono text-[#ff5740]">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full bg-gradient-to-r from-[#ff5740] to-[#ff8a70] rounded-full transition-all duration-1000 ease-out"
                        data-level={skill.level}
                        style={{ width: '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Big tech tags grid */}
        <div className="mt-20 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {TECH_ICONS.map((tech) => (
            <div
              key={tech}
              className="glow-border bg-[#ff57400a] border border-[#ff574022] rounded-xl p-3 text-center text-xs font-mono text-white/40 hover:text-[#ff5740] hover:border-[#ff574055] transition-all duration-300 cursor-default card-hover"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

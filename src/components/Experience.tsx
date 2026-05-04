import { useEffect, useRef } from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const TIMELINE = [
  {
    type: 'education',
    icon: GraduationCap,
    title: 'B.E. in Computer Engineering',
    org: 'University / College',
    period: '2022 – Present',
    desc: 'Studying computer science fundamentals, data structures, algorithms, and modern software development practices.',
    tags: ['DSA', 'DBMS', 'OS', 'Networks'],
  },
  {
    type: 'project',
    icon: Briefcase,
    title: 'Lead Developer — Akatsuki Draft',
    org: 'Personal Project',
    period: '2024 – Present',
    desc: 'Architected and built a full-featured blogging platform with React, TypeScript, Tailwind CSS, and React Router. Features include rich writing room, post management, vault archive, likes, and categories.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    type: 'achievement',
    icon: Award,
    title: 'Open Source Contributions',
    org: 'GitHub',
    period: '2023 – Present',
    desc: 'Actively contributing to open source projects and building public repositories to help the developer community.',
    tags: ['GitHub', 'Open Source', 'Collaboration'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.exp-item').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateX(0)';
              }, i * 200);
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
    <section id="experience" ref={sectionRef} className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#ff5740] font-mono text-sm tracking-widest">02.</span>
          <span className="text-white/20 text-sm tracking-widest uppercase">Experience</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#ff574022] to-transparent" />
        </div>

        <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-16">
          Journey &{' '}
          <span className="gradient-text">Milestones.</span>
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff5740] via-[#ff574033] to-transparent hidden md:block" />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="exp-item md:pl-20 relative"
                  style={{
                    opacity: 0,
                    transform: 'translateX(-20px)',
                    transition: 'opacity 0.5s ease, transform 0.5s ease',
                  }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 w-12 h-12 rounded-full bg-[#ff574022] border border-[#ff574055] flex items-center justify-center hidden md:flex">
                    <Icon size={18} className="text-[#ff5740]" />
                  </div>

                  {/* Card */}
                  <div className="glow-border bg-[#ff57400a] border border-[#ff574022] rounded-2xl p-8 card-hover group">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#ff5740] transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-[#ff5740] text-sm font-medium mt-0.5">{item.org}</p>
                      </div>
                      <span className="text-white/30 text-sm font-mono shrink-0 bg-[#ff574011] px-3 py-1 rounded-full">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-white/50 leading-relaxed text-sm mb-5">{item.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono text-[#ff5740] border border-[#ff574033] rounded-full bg-[#ff574009]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

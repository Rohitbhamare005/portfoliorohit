import { useEffect, useRef } from 'react';
import { Code2, Cpu, Globe, Zap } from 'lucide-react';

const STATS = [
  { value: '10+', label: 'Projects Built' },
  { value: '5+', label: 'Technologies' },
  { value: '100%', label: 'Commitment' },
  { value: '∞', label: 'Curiosity' },
];

const TRAITS = [
  { icon: Code2, title: 'Clean Code', desc: 'Writing maintainable, scalable, and well-documented code.' },
  { icon: Zap, title: 'Performance First', desc: 'Optimized UIs that feel snappy and responsive at every interaction.' },
  { icon: Globe, title: 'Full Stack Vision', desc: 'End-to-end thinking from design systems to backend architecture.' },
  { icon: Cpu, title: 'Problem Solver', desc: 'Breaking complex problems into elegant, simple solutions.' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-child').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('section-visible');
                el.classList.remove('section-hidden');
              }, i * 120);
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
    <section id="about" ref={sectionRef} className="py-32 px-6 relative">
      {/* Section label */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-4 reveal-child section-hidden">
          <span className="text-[#ff5740] font-mono text-sm tracking-widest">01.</span>
          <span className="text-white/20 text-sm tracking-widest uppercase">About Me</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#ff574022] to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: text */}
          <div>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 reveal-child section-hidden">
              Crafting code <br />
              <span className="gradient-text">with purpose.</span>
            </h2>

            <div className="space-y-5 text-white/55 leading-relaxed reveal-child section-hidden">
              <p>
                Hi! I'm <span className="text-white font-semibold">Rohit Bhamare</span> — a passionate
                full-stack developer based in India. I love building digital products that are both
                technically robust and visually compelling.
              </p>
              <p>
                I created <span className="text-[#ff5740] font-semibold">Akatsuki Draft</span>, a
                full-featured blogging platform built with React, TypeScript, and Tailwind CSS — where
                thoughts become stories. It features a rich writing room, vault archive, and real-time
                post management.
              </p>
              <p>
                When I'm not coding, I'm exploring new technologies, contributing to open source, or
                thinking about how to make the web a more beautiful and accessible place.
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-8 reveal-child section-hidden">
              <a
                href="https://github.com/Rohitbhamare005"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#ff574011] border border-[#ff574033] rounded-full text-[#ff5740] text-sm font-medium hover:bg-[#ff574022] hover:border-[#ff574066] transition-all duration-300"
              >
                GitHub Profile →
              </a>
              <a
                href="https://www.linkedin.com/in/rohit-bhamare"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-white/10 rounded-full text-white/50 text-sm font-medium hover:border-white/30 hover:text-white transition-all duration-300"
              >
                LinkedIn →
              </a>
            </div>
          </div>

          {/* Right: stats + traits */}
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 reveal-child section-hidden">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glow-border bg-[#ff57400a] border border-[#ff574022] rounded-2xl p-6 text-center card-hover"
                >
                  <div className="text-4xl font-black gradient-text mb-1">{stat.value}</div>
                  <div className="text-white/40 text-sm font-mono">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Traits */}
            <div className="space-y-3 reveal-child section-hidden">
              {TRAITS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-4 rounded-xl border border-[#ff574011] hover:border-[#ff574033] hover:bg-[#ff574009] transition-all duration-300 group card-hover"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#ff574022] flex items-center justify-center group-hover:bg-[#ff574033] transition-colors duration-300">
                    <Icon size={18} className="text-[#ff5740]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white/80 text-sm mb-0.5">{title}</div>
                    <div className="text-white/40 text-xs leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

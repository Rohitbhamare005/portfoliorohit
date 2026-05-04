import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const ROLES = [
  'Full Stack Developer',
  'React Developer',
  'TypeScript Enthusiast',
  'Open Source Contributor',
  'Problem Solver',
];

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 6,
  delay: Math.random() * 8,
}));

export default function Hero() {
  const [displayed, setDisplayed] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typewriter effect
  useEffect(() => {
    const role = ROLES[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIdx <= role.length) {
      setDisplayed(role.slice(0, charIdx));
      timeout = setTimeout(() => setCharIdx(c => c + 1), 80);
    } else if (!isDeleting && charIdx > role.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIdx >= 0) {
      setDisplayed(role.slice(0, charIdx));
      timeout = setTimeout(() => setCharIdx(c => c - 1), 40);
    } else {
      setIsDeleting(false);
      setRoleIdx(r => (r + 1) % ROLES.length);
      setCharIdx(0);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, roleIdx]);

  // Canvas particle web
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes: { x: number; y: number; vx: number; vy: number }[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,87,64,0.4)';
        ctx.fill();
      });

      nodes.forEach((a, i) => {
        nodes.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255,87,64,${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Canvas network */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
      />

      {/* Floating particles */}
      {PARTICLES.map(p => (
        <div
          key={p.id}
          className="particle absolute rounded-full bg-[#ff5740] pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
            opacity: 0.2,
          } as React.CSSProperties}
        />
      ))}

      {/* Rotating rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="rotate-ring w-[600px] h-[600px] rounded-full border border-[#ff574008] absolute -translate-x-1/2 -translate-y-1/2" />
        <div className="rotate-ring-reverse w-[450px] h-[450px] rounded-full border border-[#ff574012] absolute -translate-x-1/2 -translate-y-1/2" />
        <div className="rotate-ring w-[300px] h-[300px] rounded-full border border-[#ff574018] absolute -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff574033] bg-[#ff574009] mb-8 animate-[slideUp_0.6s_ease-out]">
          <span className="w-2 h-2 rounded-full bg-[#ff5740] animate-pulse" />
          <span className="text-[#ff5740] text-sm font-mono tracking-widest">AVAILABLE FOR WORK</span>
        </div>

        {/* Name */}
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-4 leading-none"
          style={{ animationDelay: '0.2s' }}
        >
          <span className="text-white">Rohit</span>
          <br />
          <span className="gradient-text">Bhamare</span>
        </h1>

        {/* Typewriter */}
        <div className="h-16 flex items-center justify-center mb-8">
          <span className="text-xl md:text-2xl text-white/50 font-mono">
            &lt;{' '}
            <span className="text-[#ff5740] font-semibold">{displayed}</span>
            <span className="typewriter-cursor text-[#ff5740]">|</span>
            {' '}/&gt;
          </span>
        </div>

        {/* Description */}
        <p className="text-white/50 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Building immersive digital experiences with{' '}
          <span className="text-white/80">React</span>,{' '}
          <span className="text-white/80">TypeScript</span>, and a passion for clean,
          performant code. Creator of{' '}
          <span className="text-[#ff5740]">Akatsuki Draft</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-shine px-8 py-4 bg-[#ff5740] text-white font-bold rounded-full shadow-[0_0_30px_rgba(255,87,64,0.4)] hover:shadow-[0_0_50px_rgba(255,87,64,0.6)] hover:-translate-y-1 transition-all duration-300 text-sm tracking-wider uppercase"
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-[#ff574033] text-white/70 font-medium rounded-full hover:border-[#ff574066] hover:text-white hover:bg-[#ff574009] hover:-translate-y-1 transition-all duration-300 text-sm tracking-wider uppercase"
          >
            Get In Touch
          </button>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-6">
          {[
            { icon: Github, href: 'https://github.com/Rohitbhamare005', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/rohit-bhamare', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:rohitsbhamare05@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group p-3 rounded-full border border-[#ff574022] hover:border-[#ff574066] hover:bg-[#ff574011] hover:shadow-[0_0_20px_rgba(255,87,64,0.2)] transition-all duration-300"
            >
              <Icon size={20} className="text-white/40 group-hover:text-[#ff5740] transition-colors duration-300" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/20 text-xs font-mono tracking-widest">SCROLL</span>
        <ArrowDown size={16} className="text-[#ff5740] opacity-60" />
      </div>
    </section>
  );
}

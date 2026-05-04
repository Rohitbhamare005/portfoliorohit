import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#ff574011] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-[#ff5740] text-2xl font-black tracking-tighter drop-shadow-[0_0_12px_rgba(255,87,64,0.5)]">
              RB
            </span>
            <span className="text-white/20 text-sm font-mono tracking-widest">/ Rohit Bhamare</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-white/30 text-sm">
            {['About', 'Projects', 'Skills', 'Contact'].map(link => (
              <button
                key={link}
                onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-[#ff5740] transition-colors duration-300"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: 'https://github.com/Rohitbhamare005' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/rohit-bhamare' },
              { icon: Mail, href: 'mailto:rohitsbhamare05@gmail.com' },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[#ff574022] hover:border-[#ff574055] hover:bg-[#ff574011] text-white/30 hover:text-[#ff5740] transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-8 border-t border-[#ff574009] flex flex-col sm:flex-row items-center justify-between gap-3 text-white/20 text-xs font-mono">
          <span>© {year} Rohit Bhamare. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Built with <Heart size={11} className="text-[#ff5740] fill-[#ff5740]" /> using React + TypeScript + Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
}

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[#090606]/90 backdrop-blur-md border-b border-[#ff574011]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2"
          >
            <span className="text-[#ff5740] text-2xl font-black tracking-tighter group-hover:drop-shadow-[0_0_12px_rgba(255,87,64,0.8)] transition-all duration-300">
              RB
            </span>
            <span className="text-white/30 text-lg font-light">/</span>
            <span className="text-white/60 text-sm font-mono tracking-widest uppercase group-hover:text-white/90 transition-colors duration-300">
              dev
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 group ${
                    activeSection === link.href.slice(1)
                      ? 'text-[#ff5740]'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-[#ff5740] transition-all duration-300 ${
                      activeSection === link.href.slice(1)
                        ? 'w-4 opacity-100'
                        : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-100'
                    }`}
                  />
                </button>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/Rohitbhamare005"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 px-5 py-2 text-sm font-semibold text-[#ff5740] border border-[#ff574033] rounded-full hover:bg-[#ff574011] hover:border-[#ff574077] hover:shadow-[0_0_20px_rgba(255,87,64,0.2)] transition-all duration-300 btn-shine"
              >
                GitHub
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white/70 hover:text-[#ff5740] transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#090606]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.label}
            onClick={() => handleNavClick(link.href)}
            className="text-4xl font-bold text-white/60 hover:text-[#ff5740] transition-all duration-300 hover:scale-110"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}

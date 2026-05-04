import { useState } from 'react';
import { Github, Linkedin, Mail, Send, MessageSquare, MapPin } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-6 relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#ff5740] opacity-[0.04] blur-[80px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#ff5740] font-mono text-sm tracking-widest">05.</span>
          <span className="text-white/20 text-sm tracking-widest uppercase">Contact</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#ff574022] to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
              Let's build <br />
              <span className="gradient-text">something.</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-10 max-w-md">
              Whether you have a project in mind, want to collaborate, or just want to say hi —
              my inbox is always open. I'll try my best to get back to you!
            </p>

            {/* Contact info cards */}
            <div className="space-y-4 mb-10">
              {[
                { icon: Mail, label: 'Email', value: 'rohitsbhamare05@gmail.com', href: 'mailto:rohitsbhamare05@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'Shirpur, Maharashtra, India', href: null },
                { icon: MessageSquare, label: 'Response time', value: 'Usually within 24 hours', href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl border border-[#ff574011] hover:border-[#ff574033] transition-colors duration-300 group">
                  <div className="w-10 h-10 rounded-lg bg-[#ff574022] flex items-center justify-center shrink-0 group-hover:bg-[#ff574033] transition-colors duration-300">
                    <Icon size={16} className="text-[#ff5740]" />
                  </div>
                  <div>
                    <div className="text-white/30 text-xs mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-white/70 text-sm hover:text-[#ff5740] transition-colors duration-300">{value}</a>
                    ) : (
                      <div className="text-white/70 text-sm">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com/Rohitbhamare005', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/rohit-bhamare05', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:rohitsbhamare05@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-3 rounded-xl border border-[#ff574022] hover:border-[#ff574066] hover:bg-[#ff574011] transition-all duration-300 text-sm text-white/40 hover:text-[#ff5740]"
                >
                  <Icon size={16} />
                  <span className="hidden sm:block">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="glow-border bg-[#ff57400a] border border-[#ff574022] rounded-3xl p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="text-6xl mb-6">🔥</div>
                <h3 className="text-2xl font-bold text-white mb-3">Message sent!</h3>
                <p className="text-white/50">Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-mono text-white/30 tracking-widest uppercase mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                    placeholder="Rohit Bhamare"
                    className="w-full bg-[#ff574009] border border-[#ff574022] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#ff574066] focus:bg-[#ff574013] transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/30 tracking-widest uppercase mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full bg-[#ff574009] border border-[#ff574022] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#ff574066] focus:bg-[#ff574013] transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/30 tracking-widest uppercase mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project or just say hello..."
                    className="w-full bg-[#ff574009] border border-[#ff574022] rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#ff574066] focus:bg-[#ff574013] transition-all duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-shine w-full flex items-center justify-center gap-3 py-4 bg-[#ff5740] text-white font-bold rounded-xl shadow-[0_0_30px_rgba(255,87,64,0.3)] hover:shadow-[0_0_50px_rgba(255,87,64,0.5)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

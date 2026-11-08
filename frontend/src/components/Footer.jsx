import React from 'react';
import { Terminal, ArrowUp, Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { personalInfo, navLinks, socialLinks } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-dark-900/90 pt-16 pb-10 overflow-hidden">
      {/* Subtle glow */}
      <div className="ambient-glow-cyan -top-40 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">

          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black text-white">
                  INTZAR <span className="gradient-text-cyan">ALI</span>
                </span>
                <p className="text-xs font-mono text-slate-400 mt-0.5">Building, Learning &amp; Creating.</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed font-light">
              BCA student at Teerthankar Mahaveer University, Moradabad. Passionate about building modern, responsive, and user-friendly web applications.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(0,242,254,0.3)] transition-all"
                title="GitHub"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 hover:shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-all"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.email}
                className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_12px_rgba(0,242,254,0.3)] transition-all"
                title="Email"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.phone}
                className="w-9 h-9 rounded-lg glass-pill flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-400 hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all"
                title="Phone"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300">Contact</h4>
            <div className="space-y-3 text-sm font-mono">
              <a
                href={socialLinks.email}
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors group"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={socialLinks.phone}
                className="flex items-center gap-2 text-slate-400 hover:text-emerald-300 transition-colors group"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>{personalInfo.phone}</span>
              </a>
              <div className="pt-2">
                <p className="text-xs text-slate-500">University</p>
                <p className="text-slate-300">Teerthankar Mahaveer University</p>
                <p className="text-xs text-slate-500 mt-0.5">Moradabad, UP</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p className="flex items-center gap-1.5">
            &copy; {new Date().getFullYear()} Intzar Ali. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors p-2 rounded-lg glass-pill"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

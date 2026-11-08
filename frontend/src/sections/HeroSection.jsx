import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowDown,
  Code2,
  Sparkles,
  Send,
  Briefcase,
  FileText,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Play,
  Image as ImageIcon,
  RefreshCw,
  Download,
  ExternalLink,
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/profile';
import Interactive3DCard from '../components/Interactive3DCard';
import TubesBackground, { PRESET_PALETTES } from '../components/TubesBackground';
import profileSuit from '../assets/intzar-suit.jpg';
import profileBlue from '../assets/intzar-blue-shirt.jpg';
import profileHoodie from '../assets/intzar-hoodie.jpg';
import { heroAnimation } from '../utils/animations';

export default function HeroSection({ onOpenVideo }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [activePhoto, setActivePhoto] = useState('hoodie');
  const [activePaletteName, setActivePaletteName] = useState('Cyber Cyan & Purple');

  const tubesRef = useRef(null);
  const sectionRef = useRef(null);
  const pillRef = useRef(null);
  const greetingRef = useRef(null);
  const headingRef = useRef(null);
  const bioRef = useRef(null);
  const buttonsRef = useRef(null);
  const tagsRef = useRef(null);
  const profileCardRef = useRef(null);
  const glow1Ref = useRef(null);
  const glow2Ref = useRef(null);

  const photoMap = { suit: profileSuit, blue: profileBlue, hoodie: profileHoodie };
  const currentPhotoSrc = photoMap[activePhoto] || profileSuit;

  useEffect(() => {
    const buttons = buttonsRef.current ? Array.from(buttonsRef.current.children) : [];
    const tags = tagsRef.current ? Array.from(tagsRef.current.children) : [];
    const glows = [glow1Ref.current, glow2Ref.current].filter(Boolean);

    const ctx = heroAnimation(sectionRef, {
      pill: pillRef.current,
      greeting: greetingRef.current,
      heading: headingRef.current,
      bio: bioRef.current,
      buttons,
      tags,
      profileCard: profileCardRef.current,
      glows,
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* 3D Tubes Interactive Cursor Canvas Background */}
      <TubesBackground
        ref={tubesRef}
        className="absolute inset-0 w-full h-full pointer-events-auto"
        enableClickInteraction={true}
        tubeCount={10}
        showHint={false}
        onPaletteChange={(palette) => setActivePaletteName(palette.name)}
      />

      {/* Ambient background glows */}
      <div
        ref={glow1Ref}
        className="ambient-glow-cyan -top-20 -left-20 animate-pulse-glow pointer-events-none opacity-40"
      />
      <div
        ref={glow2Ref}
        className="ambient-glow-purple -bottom-20 -right-20 animate-pulse-glow pointer-events-none opacity-40"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">

            {/* Status Pill */}
            <div
              ref={pillRef}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-pill border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Available for Internships &amp; Projects</span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <p
                ref={greetingRef}
                className="text-lg sm:text-xl font-medium text-slate-400 tracking-wide font-mono"
              >
                Hi, I'm <span className="text-cyan-400 font-semibold">{personalInfo.name}</span>
              </p>

              <p className="text-sm sm:text-base font-mono text-slate-400 tracking-widest uppercase">
                BCA Student &bull; MERN Stack Developer &bull; Web Developer
              </p>

              <h1
                ref={headingRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.1]"
              >
                Building Modern<br />
                <span className="gradient-text-cyan">Web Experiences</span><br />
                <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-200">
                  That Actually Work.
                </span>
              </h1>
            </div>

            {/* Bio */}
            <p
              ref={bioRef}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              {personalInfo.heroBio}
            </p>

            {/* Action Buttons */}
            <div
              ref={buttonsRef}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary px-5 py-3 rounded-xl flex items-center gap-2 text-sm font-semibold shadow-lg shadow-cyan-500/20"
              >
                <Briefcase className="w-4 h-4" />
                <span>View My Work</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-secondary px-5 py-3 rounded-xl flex items-center gap-2 text-sm font-medium hover:border-purple-500 hover:text-purple-300"
              >
                <Send className="w-4 h-4 text-purple-400" />
                <span>Let's Connect</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                className="btn-secondary px-5 py-3 rounded-xl flex items-center gap-2 text-sm font-medium hover:border-cyan-400 hover:text-cyan-300"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons */}
            <div
              ref={tagsRef}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] transition-all"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.email}
                className="p-3 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] transition-all"
                title="Email"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.phone}
                className="p-3 rounded-xl glass-pill text-slate-300 hover:text-white hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                title="Phone"
                aria-label="Call Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={onOpenVideo}
                className="flex items-center gap-2 px-3 py-3 rounded-xl glass-pill text-cyan-300 hover:text-white hover:border-cyan-400 transition-all text-xs font-mono font-semibold"
                aria-label="Play 3D story"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>3D Story</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 3D Profile */}
          <div
            ref={profileCardRef}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <Interactive3DCard
              className="relative w-64 h-64 min-[380px]:w-72 min-[380px]:h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto"
              maxTilt={18}
              scale={1.03}
            >
              {/* Outer Holographic Rings */}
              <div
                className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-spin-slow pointer-events-none"
                style={{ transform: 'translateZ(-20px)' }}
              />
              <div
                className="absolute -inset-4 rounded-full border border-purple-500/20 border-dashed animate-spin-slow pointer-events-none"
                style={{ animationDirection: 'reverse', transform: 'translateZ(-10px)' }}
              />
              <div
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-500/30 via-transparent to-purple-600/30 blur-2xl opacity-80 pointer-events-none"
                style={{ transform: 'translateZ(-30px)' }}
              />

              {/* Real Photo */}
              <div
                className="relative w-56 h-56 min-[380px]:w-64 min-[380px]:h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-600 shadow-[0_0_60px_rgba(0,242,254,0.35)] overflow-hidden"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-dark-900 border-2 border-dark-900 relative group">
                  <img
                    key={activePhoto}
                    src={currentPhotoSrc}
                    alt="Intzar Ali - MERN Stack Developer"
                    onLoad={() => setImgLoaded(true)}
                    className={`w-full h-full object-cover object-top transition-all duration-700 ${
                      imgLoaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-sm opacity-50'
                    } group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Badges */}
              <div
                className="absolute -top-2 right-2 glass-card px-3.5 py-2 rounded-xl border border-cyan-400/50 shadow-2xl flex items-center gap-2 pointer-events-none"
                style={{ transform: 'translateZ(45px)' }}
              >
                <Code2 className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-white">MERN Stack</span>
              </div>

              <div
                className="absolute -bottom-2 left-2 glass-card px-3.5 py-2 rounded-xl border border-purple-400/50 shadow-2xl flex items-center gap-2 pointer-events-none"
                style={{ transform: 'translateZ(50px)' }}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-mono font-bold text-white">BCA Student</span>
              </div>
            </Interactive3DCard>

            {/* Photo Switcher */}
            <div className="mt-4 flex items-center gap-2 bg-dark-850/80 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono pointer-events-auto">
              <span className="text-slate-400 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>Look:</span>
              </span>
              <button
                onClick={() => setActivePhoto('hoodie')}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                  activePhoto === 'hoodie'
                    ? 'bg-cyan-500 text-black font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Dev
              </button>
              <button
                onClick={() => setActivePhoto('suit')}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                  activePhoto === 'suit'
                    ? 'bg-cyan-500 text-black font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Formal
              </button>
              <button
                onClick={() => setActivePhoto('blue')}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                  activePhoto === 'blue'
                    ? 'bg-cyan-500 text-black font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Casual
              </button>
            </div>

            {/* Neon Color Switcher */}
            <div className="mt-2.5 flex items-center gap-2 bg-dark-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-cyan-500/30 text-xs font-mono shadow-[0_0_15px_rgba(0,242,254,0.15)] pointer-events-auto">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                <span>3D Neon:</span>
              </span>
              <button
                onClick={() => tubesRef.current?.nextPalette()}
                className="text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors group cursor-pointer"
                title="Click anywhere on the hero or here to cycle 3D tube colors"
              >
                <span className="text-purple-300 font-semibold group-hover:text-cyan-300 transition-colors">
                  {activePaletteName}
                </span>
                <RefreshCw className="w-3 h-3 text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
              </button>
            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-12 md:mt-16 flex flex-col items-center justify-center gap-3">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group cursor-pointer pointer-events-auto"
            aria-label="Scroll to About section"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
              Explore
            </span>
            <div className="w-7 h-11 rounded-full border-2 border-slate-600 group-hover:border-cyan-400 flex items-start justify-center p-1.5 transition-colors">
              <div className="w-1.5 h-2.5 rounded-full bg-cyan-400 animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

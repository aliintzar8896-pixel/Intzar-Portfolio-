import React, { useEffect, useRef } from 'react';
import {
  Lightbulb,
  Sparkles,
  TrendingUp,
  Users,
  Code2,
  Heart,
  Zap,
  Star,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { whyMeData } from '../data/profile';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  Lightbulb,
  Sparkles,
  TrendingUp,
  Users,
  Code2,
  Heart,
  Zap,
  Star,
};

const colorSchemes = {
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    glow: 'hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(0,242,254,0.1)]',
    gradient: 'from-cyan-500/20 to-transparent',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    glow: 'hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]',
    gradient: 'from-purple-500/20 to-transparent',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    glow: 'hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    text: 'text-pink-400',
    glow: 'hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]',
    gradient: 'from-pink-500/20 to-transparent',
  },
};

export default function WhyMeSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      validCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-me" ref={sectionRef} className="py-20 md:py-28 relative bg-dark-850/40">
      <div className="ambient-glow-cyan top-1/2 left-1/4 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Why Work With Me"
          title="What I Bring"
          highlight="To The Table"
          subtitle="Key qualities and strengths I bring to every project and collaboration."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyMeData.map((item, i) => {
            const colors = colorSchemes[item.color] || colorSchemes.cyan;
            const IconComponent = iconMap[item.icon] || Sparkles;

            return (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`glass-card p-6 sm:p-7 rounded-2xl border border-white/10 ${colors.glow} transition-all duration-300 group relative overflow-hidden cursor-default`}
              >
                {/* Top corner gradient accent */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${colors.gradient} rounded-bl-full opacity-50 group-hover:opacity-80 transition-opacity`}
                />

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl border ${colors.bg} ${colors.border} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className={`w-6 h-6 ${colors.text}`} />
                </div>

                {/* Content */}
                <h3 className={`text-lg font-bold text-white mb-3 group-hover:${colors.text} transition-colors`}>
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  {item.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className={`mt-5 h-0.5 w-0 group-hover:w-full ${colors.bg} rounded-full transition-all duration-500`}
                  style={{ background: `var(--tw-gradient-from)` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

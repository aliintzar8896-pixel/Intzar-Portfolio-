import React, { useEffect, useRef } from 'react';
import {
  GraduationCap,
  BookOpen,
  School,
  Code2,
  Server,
  Layers,
  GitBranch,
  Network,
  CheckCircle,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { journeyData } from '../data/profile';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  GraduationCap,
  BookOpen,
  School,
  Code2,
  Server,
  Layers,
  GitBranch,
  Network,
};

const colorMap = {
  cyan: {
    border: 'border-cyan-500/40',
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    dot: 'bg-dark-900 border-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.6)]',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    glow: 'hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(0,242,254,0.08)]',
  },
  blue: {
    border: 'border-blue-500/40',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    dot: 'bg-dark-900 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.6)]',
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    glow: 'hover:border-blue-500/50 hover:shadow-[0_0_25px_rgba(59,130,246,0.08)]',
  },
  purple: {
    border: 'border-purple-500/40',
    bg: 'bg-purple-500/15',
    text: 'text-purple-400',
    dot: 'bg-purple-600 border-white shadow-[0_0_20px_rgba(168,85,247,0.8)]',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    glow: 'hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.08)]',
  },
  emerald: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    dot: 'bg-dark-900 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.6)]',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    glow: 'hover:border-emerald-500/50 hover:shadow-[0_0_25px_rgba(16,185,129,0.08)]',
  },
  pink: {
    border: 'border-pink-500/40',
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    dot: 'bg-dark-900 border-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.6)]',
    badge: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
    glow: 'hover:border-pink-500/50 hover:shadow-[0_0_25px_rgba(236,72,153,0.08)]',
  },
  amber: {
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    dot: 'bg-dark-900 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)]',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    glow: 'hover:border-amber-500/50 hover:shadow-[0_0_25px_rgba(245,158,11,0.08)]',
  },
};

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const entriesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line growing from top
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 80%',
              scrub: 1,
            },
          }
        );
      }
      // Animate each timeline entry
      const validEntries = entriesRef.current.filter(Boolean);
      validEntries.forEach((entry, i) => {
        const isEven = i % 2 === 0;
        gsap.fromTo(
          entry,
          { opacity: 0, x: isEven ? -30 : 30, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: entry,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden bg-dark-850/40"
    >
      {/* Background glows */}
      <div className="ambient-glow-purple top-1/3 -right-40 pointer-events-none" />
      <div className="ambient-glow-cyan bottom-10 -left-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="My Journey"
          title="Learning Path &"
          highlight="Experience"
          subtitle="A timeline of my academic and development journey — from classroom fundamentals to building real-world full stack applications."
        />

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 timeline-line-animated rounded-full origin-top"
          />

          <div className="space-y-10 md:space-y-12">
            {journeyData.map((item, index) => {
              const isEven = index % 2 === 0;
              const colors = colorMap[item.color] || colorMap.cyan;
              const IconComponent = iconMap[item.icon] || Code2;
              const isActive = item.status === 'In Progress';

              return (
                <div
                  key={index}
                  ref={(el) => (entriesRef.current[index] = el)}
                  className={`timeline-entry relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Node Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform duration-300 hover:scale-125 ${colors.dot}`}
                    >
                      {isActive ? (
                        <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
                      ) : (
                        <CheckCircle className={`w-4 h-4 ${colors.text}`} />
                      )}
                    </div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card */}
                  <div
                    className={`ml-12 w-[calc(100%-3rem)] md:ml-0 md:w-1/2 ${
                      isEven ? 'md:pr-12 lg:pr-16' : 'md:pl-12 lg:pl-16'
                    }`}
                  >
                    <div
                      className={`glass-card p-5 sm:p-6 rounded-2xl border transition-all duration-300 group hover:-translate-y-1 ${colors.border} ${colors.glow}`}
                    >
                      {/* Year & Status */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${colors.badge} border`}>
                          {item.year}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-mono ${
                            isActive
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-white/5 text-slate-400 border border-white/10'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {/* Icon & Title */}
                      <div className="flex items-start gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center shrink-0`}>
                          <IconComponent className={`w-4 h-4 ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className={`text-base sm:text-lg font-bold text-white group-hover:${colors.text} transition-colors`}>
                            {item.title}
                          </h3>
                          <p className={`text-xs font-mono ${colors.text} mt-0.5`}>{item.subtitle}</p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-300 text-sm leading-relaxed font-light ml-11">
                        {item.description}
                      </p>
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

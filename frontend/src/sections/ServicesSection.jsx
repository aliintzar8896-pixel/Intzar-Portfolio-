import React, { useEffect, useRef } from 'react';
import {
  Globe,
  Monitor,
  Layout,
  Layers,
  Palette,
  Settings,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { servicesData } from '../data/profile';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  Globe,
  Monitor,
  Layout,
  Layers,
  Palette,
  Settings,
};

const colorSchemes = {
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    hover: 'hover:border-cyan-500/60',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    hover: 'hover:border-blue-500/60',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    hover: 'hover:border-purple-500/60',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    hover: 'hover:border-emerald-500/60',
  },
  pink: {
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    text: 'text-pink-400',
    hover: 'hover:border-pink-500/60',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    hover: 'hover:border-amber-500/60',
  },
};

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      validCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-20 md:py-28 relative">
      <div className="ambient-glow-cyan top-1/2 right-0 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Services & Capabilities"
          title="What I Can"
          highlight="Build For You"
          subtitle="Capabilities and areas of interest I am currently developing and applying through real-world projects."
        />

        {/* Disclaimer note */}
        <p className="text-center text-xs font-mono text-slate-500 mb-10 px-4">
          These are areas of active learning and personal project experience, presented as capabilities rather than professional service offerings.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesData.map((service, i) => {
            const colors = colorSchemes[service.color] || colorSchemes.cyan;
            const IconComponent = iconMap[service.icon] || Globe;

            return (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className={`glass-card p-6 rounded-2xl border border-white/10 ${colors.hover} transition-all duration-300 group hover:-translate-y-1 cursor-default`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl border ${colors.bg} ${colors.border} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`w-5 h-5 ${colors.text}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className={`text-base font-bold text-white group-hover:${colors.text} transition-colors mb-2`}>
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Hover CTA */}
                <div className={`mt-4 flex items-center gap-1.5 text-xs font-mono ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

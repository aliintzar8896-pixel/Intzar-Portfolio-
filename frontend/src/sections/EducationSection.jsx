import React, { useEffect, useRef } from 'react';
import {
  GraduationCap,
  School,
  Award,
  Calendar,
  CheckCircle2,
  BookOpen,
  Sparkles,
  MapPin,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const educationCards = [
  {
    level: "Bachelor of Computer Applications (BCA)",
    institution: "Teerthankar Mahaveer University",
    location: "Moradabad, UP",
    year: "2024 – 2027",
    status: "Currently Pursuing",
    statusColor: "emerald",
    grade: "5th Sem – Sec E",
    enrollmentNo: "TCA2468220",
    specialization: "Full Stack Web Development",
    description:
      "Intensive program covering Full Stack Development, Data Structures, Database Management, Software Engineering, and modern web technologies including the MERN stack.",
    icon: GraduationCap,
    color: "purple",
    highlight: true,
    cgpa: "78.3%",
  },
  {
    level: "Intermediate (10+2)",
    institution: "M.M.S.S.V.M. Inter College",
    location: "Madhan, Sambhal",
    year: "2022",
    status: "Completed",
    statusColor: "cyan",
    grade: "79.20%",
    specialization: "Science Stream",
    description:
      "Deepened analytical and quantitative reasoning while building the foundation for higher education in computer science and technology.",
    icon: BookOpen,
    color: "cyan",
    highlight: false,
  },
  {
    level: "High School (10th)",
    institution: "DSM Inter College",
    location: "Bhainsora",
    year: "2020",
    status: "Completed",
    statusColor: "blue",
    grade: "73.67%",
    specialization: "Science & Mathematics",
    description:
      "Built a solid academic foundation with strong performance in science and mathematics, sparking an early interest in computing.",
    icon: School,
    color: "blue",
    highlight: false,
  },
];

const colorSchemes = {
  purple: {
    border: 'border-purple-500/40',
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    badge: 'bg-purple-500/15 text-purple-300 border border-purple-500/30',
    glow: 'shadow-[0_0_40px_rgba(168,85,247,0.1)]',
    icon: 'bg-purple-500/15 border-purple-500/30 text-purple-400',
  },
  cyan: {
    border: 'border-cyan-500/30',
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30',
    glow: 'shadow-[0_0_30px_rgba(0,242,254,0.06)]',
    icon: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
  },
  blue: {
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    badge: 'bg-blue-500/10 text-blue-300 border border-blue-500/30',
    glow: '',
    icon: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  },
};

export default function EducationSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      validCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: i * 0.12,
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
    <section id="education" ref={sectionRef} className="py-20 md:py-28 relative">
      {/* Background glows */}
      <div className="ambient-glow-purple top-1/4 -right-40 pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Education"
          title="Academic"
          highlight="Background"
          subtitle="My formal education journey — building strong fundamentals and growing toward becoming a professional Full Stack Developer."
        />

        {/* Featured BCA Card */}
        <div className="mb-8">
          {educationCards
            .filter((c) => c.highlight)
            .map((edu, i) => {
              const colors = colorSchemes[edu.color];
              const IconComponent = edu.icon;
              return (
                <div
                  key={i}
                  ref={(el) => (cardsRef.current[i] = el)}
                  className={`glass-card rounded-3xl border ${colors.border} ${colors.glow} overflow-hidden`}
                >
                  {/* Top accent bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-cyan-500 to-blue-500" />

                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                      {/* Main Info */}
                      <div className="lg:col-span-2 space-y-5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${colors.badge}`}>
                            {edu.year}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            {edu.status}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                            {edu.specialization}
                          </span>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${colors.icon}`}>
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-black text-white">{edu.level}</h3>
                            <div className="flex items-center gap-2 mt-1 text-sm text-slate-300">
                              <School className={`w-4 h-4 ${colors.text} shrink-0`} />
                              <span className="font-medium">{edu.institution}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 font-mono">
                              <MapPin className="w-3.5 h-3.5 shrink-0" />
                              <span>{edu.location}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                          {edu.description}
                        </p>
                      </div>

                      {/* Stats Panel */}
                      <div className="space-y-3">
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 font-mono text-xs space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">CGPA (Agg.)</span>
                            <span className="text-white font-bold text-base">{edu.cgpa}</span>
                          </div>
                          <div className="h-px bg-white/5" />
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Current Sem</span>
                            <span className="text-cyan-300 font-bold">{edu.grade}</span>
                          </div>
                          <div className="h-px bg-white/5" />
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Enrollment</span>
                            <span className="text-purple-300 font-bold">{edu.enrollmentNo}</span>
                          </div>
                          <div className="h-px bg-white/5" />
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Expected</span>
                            <span className="text-amber-300 font-bold">2027</span>
                          </div>
                        </div>

                        {/* Semester Performance */}
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 font-mono text-xs space-y-2">
                          <span className="text-slate-400 block mb-2">Semester GPA</span>
                          {[
                            { sem: 'Sem 1', gpa: '7.57' },
                            { sem: 'Sem 2', gpa: '6.95' },
                            { sem: 'Sem 3', gpa: '8.30', highlight: true },
                            { sem: 'Sem 4', gpa: '8.48', highlight: true },
                          ].map((s) => (
                            <div key={s.sem} className="flex items-center justify-between">
                              <span className="text-slate-400">{s.sem}</span>
                              <span className={s.highlight ? 'text-cyan-300 font-bold' : 'text-white'}>
                                {s.gpa}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Secondary Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationCards
            .filter((c) => !c.highlight)
            .map((edu, i) => {
              const colors = colorSchemes[edu.color];
              const IconComponent = edu.icon;
              return (
                <div
                  key={i}
                  ref={(el) => (cardsRef.current[i + 1] = el)}
                  className={`glass-card p-6 rounded-2xl border ${colors.border} transition-all duration-300 hover:-translate-y-1 group`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${colors.icon}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${colors.badge}`}>
                          {edu.year}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 text-slate-400 border border-white/10">
                          {edu.status}
                        </span>
                      </div>

                      <h3 className={`text-base sm:text-lg font-bold text-white group-hover:${colors.text} transition-colors`}>
                        {edu.level}
                      </h3>

                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-300">
                        <School className={`w-3.5 h-3.5 ${colors.text} shrink-0`} />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 font-mono">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{edu.location}</span>
                      </div>

                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light mt-3">
                        {edu.description}
                      </p>

                      <div className={`mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono ${colors.badge} border`}>
                        <Award className="w-3.5 h-3.5" />
                        <span>Score: {edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}

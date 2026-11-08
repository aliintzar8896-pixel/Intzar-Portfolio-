import React, { useState, useEffect, useRef } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Eye,
  X,
  Image as ImageIcon,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { projectsData } from '../data/profile';
import { projectAnimation } from '../utils/animations';

// Import local images for reliable Vite bundling
import motorDoctorCover from '../assets/motor-doctor/Screenshot 2026-09-15 225336.png';
import motorDoctorArch from '../assets/motor-doctor/arch_diagram_motor_doctor.png';
import motorDoctorDfd from '../assets/motor-doctor/dfd_diagram_motor_doctor.png';
import motorDoctorScreen2 from '../assets/motor-doctor/Screenshot 2026-09-15 225408.png';
import jobPortalCover from '../assets/job-portal/job-portal-preview.svg';
import portfolioCover from '../assets/portfolio-preview.svg';

const projectImages = {
  'motor-doctor': {
    cover: motorDoctorCover,
    gallery: [motorDoctorCover, motorDoctorScreen2, motorDoctorArch, motorDoctorDfd],
  },
  'job-portal': {
    cover: jobPortalCover,
    gallery: [jobPortalCover],
  },
  'ms-medical': {
    cover: null,
    gallery: [],
  },
};

export default function ProjectsSection() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);
    const ctx = projectAnimation(sectionRef, { cards: validCards });
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const openGallery = (project, index = 0) => {
    setActiveModalProject(project);
    setActiveGalleryIndex(index);
  };

  const closeModal = () => {
    setActiveModalProject(null);
    setActiveGalleryIndex(0);
  };

  // Featured (first) project + other projects
  const [featuredProject, ...otherProjects] = projectsData;

  return (
    <section id="projects" ref={sectionRef} className="py-20 md:py-28 relative bg-dark-850/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Projects"
          title="Featured Work &"
          highlight="Projects"
          subtitle="Real-world full stack applications built to solve practical problems — from vehicle assistance to recruitment management."
        />

        {/* ── Featured Project (large card) ── */}
        <div
          ref={(el) => (cardsRef.current[0] = el)}
          className="project-card glass-card rounded-3xl border border-white/10 hover:border-cyan-500/30 overflow-hidden transition-all duration-500 group mb-16"
        >
          {/* Top accent bar */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">

            {/* Content column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                {/* Badge */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {featuredProject.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{featuredProject.category}</span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm font-medium text-cyan-400/90 mt-2 font-mono">{featuredProject.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  {featuredProject.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2">
                  {featuredProject.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {featuredProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white/5 text-slate-300 border border-white/10 group-hover:border-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {featuredProject.githubUrl && (
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {featuredProject.liveDemoUrl ? (
                  <a
                    href={featuredProject.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass-pill text-slate-400 flex items-center gap-2 border border-white/10">
                    <Clock className="w-4 h-4" />
                    <span>Coming Soon</span>
                  </span>
                )}

                {projectImages['motor-doctor'].gallery.length > 1 && (
                  <button
                    onClick={() => openGallery(featuredProject, 0)}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass-pill text-cyan-300 hover:text-white flex items-center gap-2"
                  >
                    <ImageIcon className="w-4 h-4" />
                    <span>Gallery ({projectImages['motor-doctor'].gallery.length})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Image column */}
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-0">
              <div
                onClick={() => openGallery(featuredProject, 0)}
                className="h-full relative overflow-hidden bg-dark-900 border-l border-white/5 group/img cursor-pointer"
              >
                {/* Browser bar */}
                <div className="px-4 py-3 bg-dark-850 border-b border-white/5 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[11px] font-mono text-slate-500">motor-doctor.dev</span>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: 'calc(100% - 45px)' }}>
                  <img
                    src={projectImages['motor-doctor'].cover}
                    alt="Motor Doctor Preview"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-dark-900/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <span className="px-4 py-2 rounded-xl bg-cyan-500 text-dark-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      View Gallery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Other Projects Grid ── */}
        <h3 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Other Projects
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {otherProjects.map((project, idx) => {
            const images = projectImages[project.id] || { cover: null, gallery: [] };

            return (
              <div
                key={project.id}
                ref={(el) => (cardsRef.current[idx + 1] = el)}
                className="project-card glass-card rounded-3xl border border-white/10 hover:border-cyan-500/30 overflow-hidden transition-all duration-500 group"
              >
                {/* Image / Preview area */}
                <div className="relative overflow-hidden bg-dark-850 border-b border-white/5">
                  <div className="px-4 py-2.5 flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500/70" />
                    <div className="w-2 h-2 rounded-full bg-amber-500/70" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/70" />
                    <span className="ml-2 text-[10px] font-mono text-slate-500">
                      {project.id}.dev
                    </span>
                  </div>

                  <div className="aspect-[16/9] overflow-hidden relative">
                    {images.cover ? (
                      <img
                        src={images.cover}
                        alt={`${project.title} Preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900 text-slate-600">
                        <ImageIcon className="w-12 h-12 mb-2 opacity-30" />
                        <span className="text-xs font-mono opacity-50">Preview Coming Soon</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {project.badge}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{project.category}</span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400/80 mt-1">{project.subtitle}</p>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed font-light">{project.description}</p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-white/5 text-slate-400 border border-white/8 group-hover:border-white/15 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="px-3.5 py-2 rounded-xl text-xs font-medium glass-pill text-slate-400 flex items-center gap-2 border border-white/10">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Coming Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Gallery Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative max-w-5xl w-full glass-card p-6 rounded-3xl border border-white/20 max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {activeModalProject.title} — Gallery
                </h3>
                <p className="text-xs text-cyan-400 font-mono mt-0.5">
                  Image {activeGalleryIndex + 1} of {projectImages[activeModalProject.id]?.gallery.length || 1}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                aria-label="Close gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Image */}
            <div className="my-4 flex-1 overflow-hidden rounded-xl bg-black/40 border border-white/10 flex items-center justify-center max-h-[60vh]">
              <img
                src={projectImages[activeModalProject.id]?.gallery[activeGalleryIndex]}
                alt="Preview"
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-3 overflow-x-auto py-2">
              {projectImages[activeModalProject.id]?.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveGalleryIndex(i)}
                  className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    activeGalleryIndex === i
                      ? 'border-cyan-400 shadow-[0_0_12px_rgba(0,242,254,0.6)]'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import ProjectVisualStage from './ProjectVisualStage';

export default function ProjectModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const screenshots = project?.screenshots || [];
  const hasGallery = screenshots.length > 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  const handlePrev = useCallback(() => {
    if (!hasGallery) return;
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  }, [hasGallery, screenshots.length]);

  const handleNext = useCallback(() => {
    if (!hasGallery) return;
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  }, [hasGallery, screenshots.length]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, handlePrev, handleNext]);

  const handleDiscussClick = () => {
    onClose();
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#111118] border border-white/12 shadow-[0_32px_96px_rgba(0,0,0,0.8)]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#111118]/95 backdrop-blur-md border-b border-white/[0.08]">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-xs font-medium text-violet-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400 truncate">
                    {project.tagline}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white mt-1 truncate"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 rounded-xl bg-[#181824] hover:bg-[#222232] border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-7 space-y-8">
              {/* Interactive Screenshot Viewer */}
              {hasGallery ? (
                <div className="space-y-3">
                  <div className="relative rounded-xl bg-[#09090d] border border-white/[0.08] overflow-hidden">
                    {project.aspectType === 'mobile' ? (
                      <div className="relative py-6 px-12 flex items-center justify-center min-h-[340px] sm:min-h-[440px] bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.14),transparent_65%)]">
                        <div className="h-[320px] sm:h-[420px] aspect-[9/20] rounded-[22px] bg-[#0c0c12] p-1.5 border border-white/20 shadow-2xl">
                          <img
                            src={screenshots[activeIndex].src}
                            alt={`${project.title} — ${screenshots[activeIndex].caption}`}
                            className="w-full h-full object-contain rounded-[16px] bg-[#09090d]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[16/10] w-full flex items-center justify-center bg-[#09090d]">
                        <img
                          src={screenshots[activeIndex].src}
                          alt={`${project.title} — ${screenshots[activeIndex].caption}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    {/* Prev / Next Controls */}
                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#09090d]/85 hover:bg-violet-600 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#09090d]/85 hover:bg-violet-600 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption & Counter Bar */}
                  <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-300 px-1">
                    <span>{screenshots[activeIndex].caption}</span>
                    <span className="font-mono text-slate-400 shrink-0">
                      {activeIndex + 1} / {screenshots.length}
                    </span>
                  </div>

                  {/* Thumbnail Strip */}
                  {screenshots.length > 1 && (
                    <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5">
                      {screenshots.map((shot, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                            className={`relative shrink-0 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                              project.aspectType === 'mobile'
                                ? 'w-12 h-24 bg-[#09090d]'
                                : 'w-28 aspect-[16/10] bg-[#09090d]'
                            } ${
                              isActive
                                ? 'border-violet-500 ring-2 ring-violet-500/35 opacity-100'
                                : 'border-white/10 opacity-55 hover:opacity-90'
                            }`}
                          >
                            <img
                              src={shot.src}
                              alt={shot.caption}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-white/[0.08]">
                  <ProjectVisualStage project={project} />
                </div>
              )}

              {/* Project Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
                {/* Overview & Features */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h3 className="font-display text-base font-semibold text-white mb-2.5">
                      Project Overview
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                      {project.overview}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-white mb-3">
                      Key Features
                    </h3>
                    <ul className="space-y-2.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-violet-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack & Links */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="rounded-xl bg-[#0d0d14] border border-white/[0.08] p-5 space-y-5">
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                        Technologies Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#161622] border border-white/[0.08] font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                        Project Links
                      </h3>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                        >
                          Live Demo
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#171722] hover:bg-[#1f1f2d] text-slate-100 border border-white/10 transition-colors"
                        >
                          GitHub Repository
                          <Github className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleDiscussClick}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#181824] hover:bg-violet-600 text-slate-100 border border-white/10 hover:border-violet-500 transition-colors cursor-pointer"
                      >
                        Request Similar Build
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {!project.demoUrl && !project.githubUrl && (
                        <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                          Live demo &amp; repository links can be added in{' '}
                          <code className="font-mono text-slate-400">
                            src/data/projects.js
                          </code>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

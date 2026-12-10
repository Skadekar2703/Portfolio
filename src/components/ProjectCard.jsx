import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Images, Monitor, Smartphone, Globe } from 'lucide-react';
import ProjectVisualStage from './ProjectVisualStage';

const categoryIconMap = {
  Website: Globe,
  'Android App': Smartphone,
  'Desktop Application': Monitor,
};

export default function ProjectCard({ project, index, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const CategoryIcon = categoryIconMap[project.category] || Globe;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (index % 2) * 0.05, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col rounded-2xl bg-[#111118] border border-white/[0.08] hover:border-violet-500/40 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_52px_rgba(0,0,0,0.55)]"
    >
      {/* Clickable Visual Preview */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.title}`}
        className="relative w-full text-left border-b border-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer"
      >
        <ProjectVisualStage project={project} isHovered={isHovered} />

        {/* Category & Screenshot Count Overlay Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#09090d]/85 backdrop-blur-md border border-white/12 text-xs font-medium text-slate-200">
            <CategoryIcon className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
            {project.category}
          </span>

          {project.screenshots.length > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#09090d]/85 backdrop-blur-md border border-white/12 font-mono text-[11px] text-slate-300">
              <Images className="w-3 h-3 text-blue-400" aria-hidden="true" />
              {project.screenshots.length}
            </span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-violet-300/90 mt-0.5">
                {project.tagline}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed mt-3 mb-5">
            {project.description}
          </p>
        </div>

        {/* Bottom Metadata & View Details */}
        <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#171722] border border-white/[0.07] font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors cursor-pointer ml-auto"
          >
            View Details
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

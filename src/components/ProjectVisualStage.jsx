import { LayoutDashboard, Users, TrendingUp, CheckCircle2 } from 'lucide-react';

/**
 * Renders consistent 16:10 preview frames across desktop websites, portrait
 * Android apps, and the CRM desktop placeholder without stretching images.
 */
export default function ProjectVisualStage({ project, isHovered = false }) {
  if (project.aspectType === 'desktop' && project.thumbnail) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c13]">
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.tagline}`}
          loading="lazy"
          className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out ${
            isHovered ? 'scale-[1.03]' : 'scale-100'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111118]/75 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (project.aspectType === 'mobile' && project.thumbnail) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c13] flex items-center justify-center px-6 py-4">
        {/* Subtle Studio Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.16),transparent_65%)]"
        />

        <div className="relative flex items-center justify-center h-full gap-4">
          {/* Secondary Peek Screen on Wider Cards */}
          {project.secondaryThumbnail && (
            <div
              className={`hidden sm:block h-[84%] aspect-[9/20] rounded-[16px] bg-[#09090d] p-1 border border-white/15 shadow-2xl transition-transform duration-500 ${
                isHovered ? '-translate-x-1 -rotate-2' : '-rotate-2'
              }`}
            >
              <img
                src={project.secondaryThumbnail}
                alt={`${project.title} secondary interface`}
                loading="lazy"
                className="w-full h-full object-contain rounded-[12px] bg-[#09090d]"
              />
            </div>
          )}

          {/* Primary Android Screen */}
          <div
            className={`relative z-10 h-[94%] aspect-[9/20] rounded-[18px] bg-[#09090d] p-1 border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 ${
              isHovered ? 'scale-[1.03]' : 'scale-100'
            }`}
          >
            <img
              src={project.thumbnail}
              alt={`${project.title} — ${project.tagline}`}
              loading="lazy"
              className="w-full h-full object-contain rounded-[14px] bg-[#09090d]"
            />
          </div>
        </div>
      </div>
    );
  }

  // Bespoke Dark Architectural Preview for Desktop CRM Application (no fake photo)
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c13] p-4 sm:p-5 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(59,130,246,0.14),transparent_60%)]"
      />

      <div
        className={`relative z-10 h-full w-full rounded-xl bg-[#13131d] border border-white/10 p-3.5 flex flex-col justify-between transition-transform duration-500 ${
          isHovered ? 'scale-[1.02]' : 'scale-100'
        }`}
      >
        {/* Top Mock Window Bar */}
        <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
            <span className="font-mono text-[11px] text-slate-300">
              CRM Workspace · Interface Preview
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/25">
            Desktop App
          </span>
        </div>

        {/* Mini Metric Row */}
        <div className="grid grid-cols-3 gap-2.5 my-2.5">
          <div className="rounded-lg bg-[#0d0d14] border border-white/[0.06] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1">
              <Users className="w-3 h-3 text-violet-400" aria-hidden="true" />
              Clients
            </div>
            <div className="h-2 w-12 rounded bg-white/15" />
          </div>
          <div className="rounded-lg bg-[#0d0d14] border border-white/[0.06] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1">
              <TrendingUp className="w-3 h-3 text-blue-400" aria-hidden="true" />
              Pipeline
            </div>
            <div className="h-2 w-14 rounded bg-violet-500/35" />
          </div>
          <div className="rounded-lg bg-[#0d0d14] border border-white/[0.06] p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" aria-hidden="true" />
              Tasks
            </div>
            <div className="h-2 w-10 rounded bg-emerald-400/30" />
          </div>
        </div>

        {/* Pipeline Rows */}
        <div className="space-y-1.5">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-md bg-[#0d0d14] border border-white/[0.05] px-2.5 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400/70" />
                <span className="h-1.5 w-20 sm:w-28 rounded bg-white/15" />
              </div>
              <span className="h-1.5 w-12 rounded bg-blue-400/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

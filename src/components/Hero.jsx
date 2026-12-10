import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
  Smartphone,
  Terminal,
  Cpu,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const expertiseItems = [
  { label: 'Web Development', icon: Globe },
  { label: 'Android Development', icon: Smartphone },
  { label: 'UI/UX Implementation', icon: Layers },
  { label: 'Custom Software', icon: Cpu },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Architectural Grid & Subtle Ambient Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-violet-600/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-120px] w-[420px] h-[360px] rounded-full bg-blue-500/10 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Positioning & Copy */}
          <div className="lg:col-span-7">
            {/* Availability Pill */}
            {siteConfig.availability.active && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#14141d] border border-white/10 text-xs sm:text-sm text-slate-300 mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{siteConfig.availability.label}</span>
              </motion.div>
            )}

            {/* Brand Role Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
              className="font-mono text-xs sm:text-sm tracking-wide text-violet-400 mb-3"
            >
              {siteConfig.headlineRole}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12] mb-6"
            >
              Building Digital Experiences That{' '}
              <span className="bg-gradient-to-r from-violet-400 via-violet-300 to-blue-400 bg-clip-text text-transparent">
                Move Businesses Forward.
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mb-8"
            >
              I design and develop modern websites, Android applications, and custom
              software solutions that help businesses turn ideas into powerful
              digital products.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-medium bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_28px_rgba(139,92,246,0.32)] hover:shadow-[0_0_34px_rgba(139,92,246,0.5)] transition-all duration-200 cursor-pointer"
              >
                View My Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-medium bg-[#14141d] hover:bg-[#1b1b27] text-slate-100 border border-white/10 hover:border-violet-500/40 transition-all duration-200 cursor-pointer"
              >
                Let&apos;s Discuss Your Project
                <ArrowUpRight className="w-4 h-4 text-violet-400" aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Custom Abstract Software & Code Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-[#111118] border border-white/10 p-5 sm:p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15 shrink-0" />
                  <span className="ml-1.5 font-mono text-xs text-slate-400 truncate">
                    product.architecture.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-violet-500/10 border border-violet-500/25 font-mono text-[11px] text-violet-300 shrink-0">
                  <Terminal className="w-3 h-3" aria-hidden="true" />
                  Production
                </span>
              </div>

              {/* Code & System Blueprint Block */}
              <div className="rounded-xl bg-[#09090d] border border-white/[0.07] p-4 font-mono text-xs sm:text-[13px] leading-relaxed mb-4 overflow-x-auto">
                <div className="text-slate-500">{'// End-to-end delivery'}</div>
                <div>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-blue-300">solution</span>{' '}
                  <span className="text-slate-400">=</span> {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-slate-300">web</span>
                  <span className="text-slate-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;React.js + Tailwind&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-300">android</span>
                  <span className="text-slate-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;Kotlin + Jetpack Compose&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-300">systems</span>
                  <span className="text-slate-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;CRM &amp; Custom Workflows&apos;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-300">backend</span>
                  <span className="text-slate-500">:</span>{' '}
                  <span className="text-emerald-300">&apos;Supabase · Firebase · Node&apos;</span>
                </div>
                <div>{'}'};</div>
              </div>

              {/* Modular Interface Cards Inside Composition */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#161621] border border-white/[0.07] p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-400">
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      Web UI
                    </span>
                  </div>
                  <p className="text-xs font-medium text-white">Business &amp; Commerce</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Fast, responsive interfaces
                  </p>
                </div>

                <div className="rounded-xl bg-[#161621] border border-white/[0.07] p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                      <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      Native
                    </span>
                  </div>
                  <p className="text-xs font-medium text-white">Android Apps</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Kotlin &amp; Compose builds
                  </p>
                </div>
              </div>

              {/* Bottom Status Strip */}
              <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                  Clean Architecture
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  Design → Build → Launch
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust / Expertise Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="mt-16 sm:mt-20 rounded-2xl bg-[#111118]/90 border border-white/[0.08] px-5 py-4 sm:px-8 sm:py-5"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {expertiseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-slate-200"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-violet-400 shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium tracking-tight">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

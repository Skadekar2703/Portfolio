import { motion } from 'framer-motion';
import { processSteps } from '../data/process';

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400 mb-3">
            Work Process
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            From Idea to Launch.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            A clear, structured four-step workflow that keeps scope aligned and
            progress predictable from kickoff to launch.
          </p>
        </motion.div>

        {/* Horizontal Process Grid with Subtle Connecting Line on Desktop */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-violet-500/35 via-blue-500/35 to-violet-500/15"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                className="relative rounded-2xl bg-[#111118] border border-white/[0.08] p-6 hover:border-violet-500/35 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#181825] border border-violet-500/30 font-mono text-sm font-semibold text-violet-300 mb-5 relative z-10">
                  {step.number}
                </div>

                <h3 className="font-display text-lg font-semibold text-white mb-2.5">
                  {step.number} — {step.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

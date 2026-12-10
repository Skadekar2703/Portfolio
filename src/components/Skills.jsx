import { motion } from 'framer-motion';
import { Code, Smartphone, Database, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills';

const groupIcons = {
  Frontend: Code,
  Android: Smartphone,
  'Backend & Database': Database,
  Tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400 mb-3">
            Skills &amp; Technologies
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            A Focused Stack for Web, Mobile &amp; Backend Delivery.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            The core languages, frameworks, databases, and engineering tools I use
            to build dependable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.category] || Code;
            const isViolet = group.accent === 'violet';

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
                className="rounded-2xl bg-[#111118] border border-white/[0.08] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      isViolet
                        ? 'bg-violet-500/10 border-violet-500/25 text-violet-400'
                        : 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                <p className="text-sm text-slate-400 mb-5">{group.description}</p>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl bg-[#171722] border border-white/[0.08] hover:border-violet-500/40 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

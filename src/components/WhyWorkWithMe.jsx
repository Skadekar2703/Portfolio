import { motion } from 'framer-motion';
import {
  Target,
  Sparkles,
  MonitorSmartphone,
  Boxes,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { whyWorkWithMeItems } from '../data/process';

const iconMap = {
  Target,
  Sparkles,
  MonitorSmartphone,
  Boxes,
  MessageSquare,
  ShieldCheck,
};

export default function WhyWorkWithMe() {
  return (
    <section className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400 mb-3">
            Why Work With Me
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Engineering Discipline Meets Thoughtful Product Design.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Built for business owners, founders, and teams who value clarity,
            dependability, and software that feels effortless to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyWorkWithMeItems.map((item, idx) => {
            const Icon = iconMap[item.iconName] || Target;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: 'easeOut' }}
                className="rounded-2xl bg-[#111118] border border-white/[0.08] p-6 hover:border-white/15 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400 mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { CheckCircle2, Code2, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const focusAreas = [
  'Web application development',
  'Native Android development using Kotlin',
  'Business and management software',
  'Responsive UI development',
  'End-to-end project implementation',
];

const highlightedTech = [
  'React.js',
  'Kotlin',
  'Jetpack Compose',
  'Java',
  'JavaScript',
  'Firebase',
  'Supabase',
  'Node.js',
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400 mb-3">
              About Me
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-6">
              Turning Ideas Into Functional Digital Products.
            </h2>

            <div className="space-y-4 text-slate-400 text-base leading-relaxed mb-8">
              <p>
                I work as an independent software developer focused on helping
                businesses launch reliable web platforms, native Android apps, and
                custom internal tools. Instead of treating design and engineering
                as separate handoffs, I build cohesive products from interface
                layout to functional logic.
              </p>
              <p>
                Whether you need a customer-facing storefront, a mobile application
                in Kotlin and Jetpack Compose, or a structured CRM and clinic
                management system, my goal is clean execution that works smoothly
                for your users and team.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4">
                Core Focus Areas
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-violet-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-3.5">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {highlightedTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#14141d] border border-white/[0.08] font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Developer Brand & Engagement Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#111118] border border-white/[0.08] p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400 shrink-0">
                  <Code2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    {siteConfig.brandLogo}
                  </p>
                  <p className="text-sm text-violet-400 mt-0.5">
                    {siteConfig.headlineRole}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed">
                Available for freelance websites, native Android apps, and tailored
                business software—built cleanly with direct communication from start
                to launch.
              </p>

              <div className="pt-5 border-t border-white/[0.08] space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">Focus</span>
                  <span className="text-slate-200 text-right">
                    Web · Android · Business CRM
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">Engagement</span>
                  <span className="text-slate-200 text-right">
                    Freelance &amp; Contract
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-400">Availability</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Open for Projects
                  </span>
                </div>
              </div>

              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.25)] transition-all duration-200"
              >
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Globe, Smartphone, LayoutDashboard, Layers, Check } from 'lucide-react';
import { services } from '../data/services';

const iconMap = {
  Globe,
  Smartphone,
  LayoutDashboard,
  Layers,
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400 mb-3">
            Services
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Practical Software Solutions Built Around Your Business.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Focused web, mobile, and management software services designed to take
            your product from concept to dependable daily operation.
          </p>
        </motion.div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Globe;
            const isViolet = service.accent === 'violet';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
                className="group relative rounded-2xl bg-[#111118] border border-white/[0.08] hover:border-violet-500/40 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
                      isViolet
                        ? 'bg-violet-500/10 border-violet-500/25 text-violet-400 group-hover:bg-violet-500/20'
                        : 'bg-blue-500/10 border-blue-500/25 text-blue-400 group-hover:bg-blue-500/20'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <span className="font-mono text-xs text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">
                  {service.summary}
                </p>

                <ul className="space-y-2.5 pt-5 border-t border-white/[0.07]">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          isViolet ? 'text-violet-400' : 'text-blue-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Mail, MessageCircle, ArrowUpRight, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Contact() {
  const emailHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    'Project Inquiry'
  )}&body=${encodeURIComponent(
    'Hi, I saw your portfolio and would like to discuss a project.'
  )}`;

  const whatsappHref = siteConfig.contact.whatsappUrl;

  const phoneHref = `tel:+${siteConfig.contact.whatsappNumber}`;

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#111118] border border-white/[0.08] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-block font-mono text-xs uppercase tracking-widest text-violet-400">
                Contact
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Have a Project in Mind? Let&apos;s Build It.
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Whether you need a business website, an Android application, or a
                custom software solution, reach out directly by email or WhatsApp
                and let&apos;s discuss your idea.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-slate-400">
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-violet-400" aria-hidden="true" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                  <span>{siteConfig.contact.location}</span>
                </span>
              </div>
            </motion.div>

            {/* Right Direct Action Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* Direct Email Card */}
              <a
                href={emailHref}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-[#0b0b10] border border-white/10 hover:border-violet-500/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-slate-500 group-hover:text-violet-400 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    Send an Email
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 break-all">
                    {siteConfig.contact.email}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 group-hover:text-violet-300">
                  Mail Directly
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>

              {/* Direct WhatsApp Card */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-6 rounded-2xl bg-[#0b0b10] border border-white/10 hover:border-emerald-500/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 group-hover:text-emerald-300">
                  Message Directly
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

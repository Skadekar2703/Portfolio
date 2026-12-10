import { ArrowUp, Code2, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { services } from '../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07070b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-[#14141d] border border-white/10 flex items-center justify-center text-violet-400">
                <Code2 className="w-4.5 h-4.5" aria-hidden="true" />
              </span>
              <div>
                <span className="font-display font-bold text-lg text-white">
                  {siteConfig.brandLogo}
                  <span className="text-violet-400">.</span>
                </span>
                <p className="font-mono text-[11px] text-slate-400">
                  {siteConfig.brandTag}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Freelance software developer designing and building modern websites,
              native Android applications, and custom business software.
            </p>

            {/* Direct Contact Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Send Email"
                className="w-9 h-9 rounded-lg bg-[#12121a] border border-white/[0.08] hover:border-violet-500/40 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="w-9 h-9 rounded-lg bg-[#12121a] border border-white/[0.08] hover:border-emerald-500/40 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('services');
                    }}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-500 text-center sm:text-left">
            &copy; {currentYear} {siteConfig.brandLogo}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12121a] hover:bg-[#1a1a26] border border-white/[0.08] hover:border-violet-500/40 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

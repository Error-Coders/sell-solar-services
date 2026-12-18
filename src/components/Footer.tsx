import { MapPin, MessageCircle, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalDoc>(null);

  return (
    <footer className="border-t border-white/10 bg-[#171A18] text-white/75">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
                <Sun className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
                  {siteConfig.brand.namePrimary}
                </span>
                <span className="text-[10px] font-medium tracking-[0.18em] text-white/60">
                  {siteConfig.brand.nameSecondary}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.brand.tagline} Tailored solar, hybrid backup, and energy
              services for homes, businesses, industries, and agriculture.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>Service Coverage: {siteConfig.brand.coverage}</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#solutions" className="transition-colors hover:text-white">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="transition-colors hover:text-white">
                    How We Work
                  </a>
                </li>
                <li>
                  <a href="#calculator" className="transition-colors hover:text-white">
                    Solar Calculator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#opportunity" className="transition-colors hover:text-white">
                    Bangladesh Solar Context
                  </a>
                </li>
                <li>
                  <a href="#terminology" className="transition-colors hover:text-white">
                    Solar Terminology
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-300 transition-colors hover:text-amber-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </li>
                {siteConfig.contact.socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="transition-colors hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.namePrimary}{' '}
            {siteConfig.brand.nameSecondary}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Lightweight Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div className="relative max-w-lg rounded-2xl border border-white/15 bg-[#2A2F2B] p-6 text-white shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 id="legal-modal-title" className="font-display text-xl font-bold">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {legalModal === 'privacy'
                ? 'Any contact details or electricity usage information you enter on this website are used solely to prepare your requested solar consultation or quotation. Update this placeholder notice with your finalized business privacy policy before launch.'
                : 'All system capacities, panel counts, and pricing ranges shown on this website are indicative estimates for initial planning only. Final system design, equipment selection, scope, and pricing are confirmed only after technical assessment and formal quotation.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-6 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-[#202421] hover:bg-amber-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

import { ArrowUpRight, Menu, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Solar calculator', href: '#calculator' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-black/8 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Replaceable Brand-Neutral Logo */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={`${siteConfig.brand.namePrimary} ${siteConfig.brand.nameSecondary} Home`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8F135] text-[#202421]">
            <Sun className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-display text-xs font-extrabold tracking-[0.12em] text-[#202421]">
              {siteConfig.brand.namePrimary}
            </span>
            <span className="text-[11px] font-medium tracking-[0.14em] text-[#202421]/55">
              / {siteConfig.brand.nameSecondary}
            </span>
          </div>
        </a>

        {/* Desktop Navigation + Primary CTA */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-[#202421]/70 transition-colors hover:text-[#202421]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#202421] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#2E342F]"
          >
            <span>Request a quotation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#202421] hover:bg-black/5 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-black/10 bg-white px-4 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-base font-medium text-[#202421]/85 hover:bg-black/5 hover:text-[#202421]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[#202421] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2E342F]"
            >
              <span>Request a quotation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

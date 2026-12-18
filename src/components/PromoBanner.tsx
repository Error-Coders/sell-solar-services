import { ArrowRight } from 'lucide-react';

interface PromoBannerProps {
  variant: 'dark-atmospheric' | 'amber-contrast' | 'stone-architectural';
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export function PromoBanner({
  variant,
  headline,
  description,
  ctaLabel,
  ctaHref,
}: PromoBannerProps) {
  if (variant === 'dark-atmospheric') {
    return (
      <section className="relative overflow-hidden bg-[#202421] py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-amber-500/15 blur-[100px]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {headline}
            </h2>
            <p className="mt-2.5 text-base text-white/75">{description}</p>
          </div>
          <a
            href={ctaHref}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-400 px-6 py-3.5 text-sm font-semibold text-[#202421] transition-all hover:bg-amber-300"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>
    );
  }

  if (variant === 'amber-contrast') {
    return (
      <section className="bg-gradient-to-br from-amber-400 via-amber-400 to-amber-300 py-14 text-[#202421] sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#202421] sm:text-3xl">
              {headline}
            </h2>
            <p className="mt-2 text-base font-medium text-[#202421]/80">{description}</p>
          </div>
          <a
            href={ctaHref}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#202421] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2E342F]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="border-y border-black/8 bg-[#F2EFE9] py-16 text-[#202421] sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#202421] sm:text-3xl">
            {headline}
          </h2>
          <p className="mt-2.5 text-base text-[#202421]/72">{description}</p>
        </div>
        <a
          href={ctaHref}
          className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#202421]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#202421] shadow-sm transition-all hover:border-[#202421] hover:bg-[#202421] hover:text-white"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}

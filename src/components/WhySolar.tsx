import { BatteryCharging, Building2, Leaf, SunMedium, TrendingDown } from 'lucide-react';
import { whySolarBenefits } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const benefitIcons = [SunMedium, TrendingDown, BatteryCharging, Building2, Leaf];

export function WhySolar() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      ref={ref}
      id="why-solar"
      className="border-t border-black/8 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Practical Value
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem]">
            More Than Just Solar Panels.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202421]/70">
            When designed around real consumption and site conditions, solar becomes a
            practical infrastructure upgrade for everyday operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {whySolarBenefits.map((benefit, idx) => {
            const Icon = benefitIcons[idx % benefitIcons.length];
            return (
              <div
                key={benefit.title}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`reveal ${
                  isVisible ? 'is-visible' : ''
                } rounded-2xl border border-black/8 bg-[#FAF9F6] p-6 transition-colors hover:border-amber-500/40`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#202421] text-amber-400">
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <h3 className="mt-5 font-display text-base font-bold leading-snug text-[#202421]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202421]/68">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

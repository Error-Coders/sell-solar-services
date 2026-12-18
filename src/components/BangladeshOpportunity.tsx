import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frameId: number;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="font-display tabular-nums">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function BangladeshOpportunity() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.18);
  const stats = siteConfig.bangladeshOpportunityStats;

  return (
    <section
      ref={ref}
      id="opportunity"
      className="border-b border-black/8 bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end`}
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              National Solar Context
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Bangladesh Is Sitting on an Energy Opportunity.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#202421]/72">
              Solar adoption is growing, but there is significant untapped potential
              across rooftops, commercial facilities, industrial buildings, and
              agricultural operations.
            </p>
          </div>
        </div>

        {/* 3 Stat Cards — Clearly distinguishing Installed Capacity vs Estimated Potential */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat, idx) => {
            const isPotential = stat.category === 'Estimated Potential';
            return (
              <div
                key={stat.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`reveal ${
                  isVisible ? 'is-visible' : ''
                } flex flex-col justify-between rounded-2xl border p-7 transition-shadow hover:shadow-md ${
                  isPotential
                    ? 'border-amber-500/35 bg-[#202421] text-white'
                    : 'border-black/8 bg-white text-[#202421]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        isPotential
                          ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30'
                          : 'bg-[#F2EFE9] text-[#202421]/75'
                      }`}
                    >
                      {stat.category}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 ${
                        isPotential ? 'text-amber-400' : 'text-[#202421]/35'
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-6 text-4xl font-bold tracking-tight sm:text-5xl ${
                      isPotential ? 'text-amber-400' : 'text-[#202421]'
                    }`}
                  >
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      active={isVisible}
                    />
                  </div>

                  <h3
                    className={`mt-3 font-display text-base font-semibold ${
                      isPotential ? 'text-white' : 'text-[#202421]'
                    }`}
                  >
                    {stat.label}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPotential ? 'text-white/70' : 'text-[#202421]/68'
                    }`}
                  >
                    {stat.detail}
                  </p>
                </div>

                <p
                  className={`mt-6 border-t pt-3.5 text-[11px] leading-snug ${
                    isPotential
                      ? 'border-white/12 text-white/55'
                      : 'border-black/8 text-[#202421]/50'
                  }`}
                >
                  Source: {stat.source}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

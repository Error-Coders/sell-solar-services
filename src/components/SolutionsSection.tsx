import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { solutionsData } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface SolutionsSectionProps {
  onSelectSolution: (solutionTitle: string) => void;
}

export function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={ref}
      id="solutions"
      className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Tailored Configurations
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem]">
            Energy Solutions for Different Needs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202421]/70">
            Every property has a different load profile, roof structure, and backup
            priority. Explore the approach that fits your situation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {solutionsData.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                className={`reveal ${
                  isVisible ? 'is-visible' : ''
                } group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(17,19,21,0.08)]`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#2A2F2B]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#202421]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-[#202421]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#202421]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#202421]/72">
                      {item.shortDesc}
                    </p>

                    {/* Lightweight Expandable Details */}
                    {isExpanded && (
                      <div className="mt-4 space-y-2.5 rounded-xl border border-black/8 bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#202421]/80">
                        <div>
                          <span className="font-semibold text-[#202421]">Best for: </span>
                          {item.details.bestFor}
                        </div>
                        <div>
                          <span className="font-semibold text-[#202421]">Typical setup: </span>
                          {item.details.typicalApproach}
                        </div>
                        <div>
                          <span className="font-semibold text-[#202421]">Key factors: </span>
                          {item.details.keyConsideration}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/8 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202421]/70 transition-colors hover:text-[#202421]"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Explore Solution'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <a
                      href="#contact"
                      onClick={() => onSelectSolution(item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 transition-colors hover:text-amber-600"
                    >
                      <span>Discuss Your Requirements</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

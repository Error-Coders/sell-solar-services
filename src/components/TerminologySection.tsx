import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { terminologyData } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function TerminologySection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);
  const [openTerm, setOpenTerm] = useState<string | null>(terminologyData[0].term);

  return (
    <section
      ref={ref}
      id="terminology"
      className="border-t border-black/8 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Quick Reference
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl">
            Solar, Without the Confusion.
          </h2>
          <p className="mt-3 text-base text-[#202421]/70">
            Eight everyday terms you will hear when planning a solar or backup system.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {terminologyData.map((item) => {
            const isOpen = openTerm === item.term;
            return (
              <button
                key={item.term}
                type="button"
                onClick={() => setOpenTerm(isOpen ? null : item.term)}
                aria-expanded={isOpen}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                  isOpen
                    ? 'border-[#202421] bg-[#202421] text-white shadow-md'
                    : 'border-black/8 bg-[#FAF9F6] text-[#202421] hover:border-black/25'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold">{item.term}</h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isOpen ? 'text-amber-300' : 'text-amber-700'
                      }`}
                    >
                      {item.short}
                    </p>
                  </div>
                  <ChevronDown
                    className={`mt-0.5 h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-amber-300' : 'text-[#202421]/45'
                    }`}
                  />
                </div>

                {isOpen && (
                  <p className="mt-3.5 border-t border-white/12 pt-3 text-xs leading-relaxed text-white/80">
                    {item.definition}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

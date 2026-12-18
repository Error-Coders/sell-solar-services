import { Plus } from 'lucide-react';
import { useState } from 'react';
import { faqData } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      ref={ref}
      id="faq"
      className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} text-center`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Common Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl">
            Questions Before You Go Solar?
          </h2>
          <p className="mt-3 text-base text-[#202421]/70">
            Clear answers on sizing, weather, batteries, net metering, and nationwide
            support in Bangladesh.
          </p>
        </div>

        <div className="mt-12 divide-y divide-black/10 rounded-2xl border border-black/8 bg-white px-6 sm:px-8">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <span className="font-display text-base font-semibold text-[#202421] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? 'rotate-45 border-[#202421] bg-[#202421] text-white'
                        : 'border-black/15 text-[#202421]/70'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#202421]/72 sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

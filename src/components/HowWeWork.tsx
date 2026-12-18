import { ArrowRight } from 'lucide-react';
import { howWeWorkSteps } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function HowWeWork() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="border-b border-black/8 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem]">
            From Your Requirements to a Working Solution.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202421]/70">
            We act as your energy solutions partner — coordinating assessment,
            engineering selection, equipment sourcing, installation, and long-term care.
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-black/12 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-7">
            {howWeWorkSteps.map((item, idx) => (
              <div
                key={item.step}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`reveal ${
                  isVisible ? 'is-visible' : ''
                } relative pl-12 lg:pl-0`}
              >
                {/* Mobile vertical connector line */}
                {idx < howWeWorkSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-[-2rem] left-[19px] top-11 w-px bg-black/12 lg:hidden"
                  />
                )}

                {/* Step badge */}
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-[#FAF9F6] font-mono text-xs font-semibold text-[#202421] shadow-xs lg:relative lg:z-10 lg:h-12 lg:w-12 lg:text-sm">
                  {item.step}
                </div>

                <div className="lg:mt-6">
                  <h3 className="font-display text-lg font-bold text-[#202421]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202421]/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Post-section CTA */}
        <div
          className={`reveal ${
            isVisible ? 'is-visible' : ''
          } mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-black/8 bg-[#FAF9F6] p-6 sm:flex-row sm:items-center sm:p-8`}
        >
          <div>
            <h3 className="font-display text-xl font-bold text-[#202421]">
              Have a project in mind? Let&apos;s discuss it.
            </h3>
            <p className="mt-1 text-sm text-[#202421]/68">
              Share your property type and electricity needs for an initial consultation.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#202421] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2E342F]"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowUpRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#202421] text-white"
    >
      {/* Full-width Architectural Solar Rooftop Visual */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-solar.jpg"
          alt="Modern industrial and commercial rooftop solar installation"
          className="h-full w-full object-cover object-center"
        />
        {/* Clean dark architectural vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#202421]/88 via-[#202421]/60 to-[#202421]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#202421]/70 via-transparent to-[#202421]/25" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          {/* Confident Editorial Headline */}
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
            Your sun, your energy,
            <br />
            <span className="text-[#C8F135]">your future.</span>
          </h1>

          {/* Concise Supporting Copy */}
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/78 sm:text-[17px]">
            From solar power and backup systems to complete energy solutions, get the
            right setup for your home, business, or industry. We analyze your needs,
            design your solution, and help bring it to life.
          </p>

          {/* Clean Rectangular Primary CTA + Minimal Text Secondary CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[#C8F135] px-6 py-3.5 text-sm font-semibold text-[#202421] transition-all hover:bg-[#d6f75c]"
            >
              <span>Request a solar assessment</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#solutions"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition-colors hover:text-[#C8F135]"
            >
              <span>Explore solutions</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

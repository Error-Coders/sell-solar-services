import { useState } from 'react';
import { BangladeshOpportunity } from './components/BangladeshOpportunity';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowWeWork } from './components/HowWeWork';
import { Navbar } from './components/Navbar';
import { PromoBanner } from './components/PromoBanner';
import { ServicesSection } from './components/ServicesSection';
import { type CalculatorSummary, SolarCalculator } from './components/SolarCalculator';
import { SolutionsSection } from './components/SolutionsSection';
import { TerminologySection } from './components/TerminologySection';
import { WhySolar } from './components/WhySolar';

export function App() {
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(
    undefined
  );
  const [calculatorSummary, setCalculatorSummary] =
    useState<CalculatorSummary | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#202421]">
      <Navbar />

      <main>
        <Hero />

        <BangladeshOpportunity />

        <SolutionsSection
          onSelectSolution={(title) => setPreselectedInterest(title)}
        />

        <PromoBanner
          variant="dark-atmospheric"
          headline="Have an Unused Rooftop?"
          description="It might be time to explore what it can do for your electricity usage and backup reliability."
          ctaLabel="Check My Solar Potential"
          ctaHref="#calculator"
        />

        <HowWeWork />

        <SolarCalculator
          onRequestAssessment={(summary) => setCalculatorSummary(summary)}
        />

        <WhySolar />

        <PromoBanner
          variant="amber-contrast"
          headline="Not Sure What System You Need?"
          description="Tell us about your electricity usage. We'll help you understand your options."
          ctaLabel="Book a Consultation"
          ctaHref="#contact"
        />

        <ServicesSection
          onSelectService={(title) => setPreselectedInterest(title)}
        />

        <TerminologySection />

        <PromoBanner
          variant="stone-architectural"
          headline="Need a Solar Quote?"
          description="Get an initial estimate and discuss the right configuration for your property."
          ctaLabel="Request a Quotation"
          ctaHref="#contact"
        />

        <FaqSection />

        <ContactSection
          preselectedInterest={preselectedInterest}
          calculatorSummary={calculatorSummary}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;

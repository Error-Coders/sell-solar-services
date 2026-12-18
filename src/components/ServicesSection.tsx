import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  MapPinned,
  RefreshCw,
  Settings,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { servicesData } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const serviceIcons = [
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  MapPinned,
  Settings,
  Wrench,
  ShieldCheck,
  RefreshCw,
];

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);

  return (
    <section
      ref={ref}
      id="services"
      className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal ${
            isVisible ? 'is-visible' : ''
          } flex flex-col justify-between gap-6 lg:flex-row lg:items-end`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Lifecycle Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem]">
              Support at Every Stage of Your Energy Project.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#202421]/68">
            Service scope, availability, and pricing depend on your project location,
            existing electrical setup, and technical requirements.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            return (
              <div
                key={service.title}
                style={{ transitionDelay: `${(idx % 4) * 60}ms` }}
                className={`reveal ${
                  isVisible ? 'is-visible' : ''
                } group flex flex-col justify-between rounded-2xl border border-black/8 bg-white p-6 transition-all hover:border-black/20 hover:shadow-sm`}
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2EFE9] text-[#202421] transition-colors group-hover:bg-[#202421] group-hover:text-amber-400">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-[#202421]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#202421]/68">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 opacity-90 transition-colors hover:text-amber-600"
                >
                  <span>Inquire about this service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#202421] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2E342F]"
          >
            <span>Tell Us What You Need</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

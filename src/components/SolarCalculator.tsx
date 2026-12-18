import { ArrowRight, Calculator, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  type BatteryPreferenceKey,
  type ObjectiveKey,
  type PropertyTypeKey,
  siteConfig,
} from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export interface CalculatorSummary {
  monthlyBillBdt: number;
  propertyType: PropertyTypeKey;
  rooftopAreaSqFt: string;
  objective: ObjectiveKey;
  batteryPreference: BatteryPreferenceKey;
  capacityRangeKw: string;
  panelRange: string;
  areaRequiredRangeSqFt: string;
  priceRangeBdt: string;
  batteryRangeKwh: string | null;
}

interface SolarCalculatorProps {
  onRequestAssessment: (summary: CalculatorSummary) => void;
}

function formatBdt(amount: number): string {
  // Round to nearest 5,000 BDT for clean indicative ranges
  const rounded = Math.round(amount / 5000) * 5000;
  return `৳${rounded.toLocaleString('en-US')}`;
}

export function SolarCalculator({ onRequestAssessment }: SolarCalculatorProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);
  const cfg = siteConfig.calculatorDefaults;

  const [monthlyBill, setMonthlyBill] = useState<number>(cfg.defaultBillBdt);
  const [propertyType, setPropertyType] = useState<PropertyTypeKey>('home');
  const [rooftopArea, setRooftopArea] = useState<string>('');
  const [objective, setObjective] = useState<ObjectiveKey>('reduce_cost');
  const [batteryPref, setBatteryPref] = useState<BatteryPreferenceKey>('basic');

  const estimate = useMemo(() => {
    const tariff = cfg.blendedTariffBdtPerKwh[propertyType];
    const estimatedMonthlyKwh = monthlyBill / tariff;

    // Target 70%–90% daytime/offset sizing as a realistic starting band
    const rawKw = estimatedMonthlyKwh / cfg.monthlyKwhPerKw;
    const minKw = Math.max(1, Math.round(rawKw * 0.72 * 2) / 2);
    const maxKw = Math.max(minKw + 0.5, Math.round(rawKw * 0.95 * 2) / 2);

    const minPanels = Math.max(2, Math.round((minKw * 1000) / cfg.panelWattageW));
    const maxPanels = Math.max(minPanels + 1, Math.round((maxKw * 1000) / cfg.panelWattageW));

    const minArea = Math.round(minKw * cfg.sqFtPerKw);
    const maxArea = Math.round(maxKw * cfg.sqFtPerKw);

    const scaleFactorMin = minKw >= cfg.scaleDiscountThresholdKw ? cfg.scaleDiscountFactor : 1;
    const scaleFactorMax = maxKw >= cfg.scaleDiscountThresholdKw ? cfg.scaleDiscountFactor : 1;

    const baseMinCost = minKw * cfg.baseCostPerKwBdt.min * scaleFactorMin;
    const baseMaxCost = maxKw * cfg.baseCostPerKwBdt.max * scaleFactorMax;

    const batteryRatio = cfg.batteryKwhPerKwRatio[batteryPref];
    const minBatteryKwh =
      batteryRatio > 0 ? Math.max(2.4, Math.round(minKw * batteryRatio * 10) / 10) : 0;
    const maxBatteryKwh =
      batteryRatio > 0 ? Math.max(minBatteryKwh + 1.2, Math.round(maxKw * batteryRatio * 10) / 10) : 0;

    const totalMinCost = baseMinCost + minBatteryKwh * cfg.batteryCostPerKwhBdt.min;
    const totalMaxCost = baseMaxCost + maxBatteryKwh * cfg.batteryCostPerKwhBdt.max;

    const parsedRoof = Number(rooftopArea);
    const roofFitsMin = !rooftopArea || Number.isNaN(parsedRoof) || parsedRoof >= minArea;

    return {
      minKw,
      maxKw,
      minPanels,
      maxPanels,
      minArea,
      maxArea,
      totalMinCost,
      totalMaxCost,
      minBatteryKwh,
      maxBatteryKwh,
      roofFitsMin,
    };
  }, [monthlyBill, propertyType, rooftopArea, batteryPref, cfg]);

  const handleAssessmentClick = () => {
    onRequestAssessment({
      monthlyBillBdt: monthlyBill,
      propertyType,
      rooftopAreaSqFt: rooftopArea,
      objective,
      batteryPreference: batteryPref,
      capacityRangeKw: `${estimate.minKw} – ${estimate.maxKw} kW`,
      panelRange: `${estimate.minPanels} – ${estimate.maxPanels} panels (~${cfg.panelWattageW}W)`,
      areaRequiredRangeSqFt: `${estimate.minArea.toLocaleString('en-US')} – ${estimate.maxArea.toLocaleString('en-US')} sq ft`,
      priceRangeBdt: `${formatBdt(estimate.totalMinCost)} – ${formatBdt(estimate.totalMaxCost)}`,
      batteryRangeKwh:
        estimate.minBatteryKwh > 0
          ? `${estimate.minBatteryKwh} – ${estimate.maxBatteryKwh} kWh`
          : null,
    });
  };

  return (
    <section
      ref={ref}
      id="calculator"
      className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Indicative Estimator
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#202421] sm:text-4xl lg:text-[2.65rem]">
            Solar Potential &amp; Sizing Calculator.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#202421]/70">
            Explore an indicative system range based on your monthly electricity bill
            and backup preferences. Use this as a starting point before a technical assessment.
          </p>
        </div>

        <div
          className={`reveal ${
            isVisible ? 'is-visible' : ''
          } mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12`}
        >
          {/* Left: Interactive Inputs */}
          <div className="rounded-2xl border border-black/8 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 border-b border-black/8 pb-4">
              <Calculator className="h-5 w-5 text-amber-600" />
              <h3 className="font-display text-lg font-bold text-[#202421]">
                Your Property &amp; Usage Details
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {/* Monthly Electricity Bill */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="calc-bill"
                    className="text-sm font-semibold text-[#202421]"
                  >
                    Monthly Electricity Bill (BDT)
                  </label>
                  <span className="font-mono text-lg font-bold text-amber-700">
                    ৳{monthlyBill.toLocaleString('en-US')}
                  </span>
                </div>
                <input
                  id="calc-bill"
                  type="range"
                  min={cfg.minBillBdt}
                  max={cfg.maxBillBdt}
                  step={cfg.billStepBdt}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="solar-range mt-3 w-full"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-mono text-[#202421]/50">
                  <span>৳{cfg.minBillBdt.toLocaleString('en-US')}</span>
                  <span>৳{(cfg.maxBillBdt / 2).toLocaleString('en-US')}</span>
                  <span>৳{cfg.maxBillBdt.toLocaleString('en-US')}+</span>
                </div>
              </div>

              {/* Property Type */}
              <div>
                <span className="block text-sm font-semibold text-[#202421]">
                  Property Type
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { key: 'home', label: 'Home' },
                      { key: 'commercial', label: 'Commercial' },
                      { key: 'industrial', label: 'Industrial' },
                      { key: 'agricultural', label: 'Agricultural' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setPropertyType(opt.key)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all ${
                        propertyType === opt.key
                          ? 'border-[#202421] bg-[#202421] text-white'
                          : 'border-black/12 bg-[#FAF9F6] text-[#202421]/80 hover:border-black/30'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Objective & Available Rooftop Space */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="calc-objective"
                    className="block text-sm font-semibold text-[#202421]"
                  >
                    Primary Objective
                  </label>
                  <select
                    id="calc-objective"
                    value={objective}
                    onChange={(e) => setObjective(e.target.value as ObjectiveKey)}
                    className="mt-2 w-full rounded-lg border border-black/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#202421] focus:border-amber-500 focus:outline-none"
                  >
                    <option value="reduce_cost">Reduce electricity costs</option>
                    <option value="backup">Backup power</option>
                    <option value="independence">Energy independence</option>
                    <option value="mixed">Mixed use</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-roof"
                    className="block text-sm font-semibold text-[#202421]"
                  >
                    Available Rooftop Space (sq ft, optional)
                  </label>
                  <input
                    id="calc-roof"
                    type="number"
                    min={0}
                    placeholder="e.g. 800 (if known)"
                    value={rooftopArea}
                    onChange={(e) => setRooftopArea(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-black/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#202421] placeholder:text-[#202421]/40 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Battery Backup Preference */}
              <div>
                <span className="block text-sm font-semibold text-[#202421]">
                  Battery Backup Preference
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { key: 'none', label: 'No backup' },
                      { key: 'basic', label: 'Basic backup' },
                      { key: 'extended', label: 'Extended backup' },
                      { key: 'unsure', label: 'Not sure' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setBatteryPref(opt.key)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all ${
                        batteryPref === opt.key
                          ? 'border-amber-500 bg-amber-50 text-[#202421] ring-1 ring-amber-500'
                          : 'border-black/12 bg-[#FAF9F6] text-[#202421]/80 hover:border-black/30'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Indicative Results */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#202421] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
                  Indicative Estimate
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white/75">
                  Bangladesh Defaults
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    System Capacity
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-amber-300 sm:text-2xl">
                    {estimate.minKw} – {estimate.maxKw} kW
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Approx. Panels ({cfg.panelWattageW}W)
                  </p>
                  <p className="mt-1.5 font-mono text-xl font-bold text-white sm:text-2xl">
                    {estimate.minPanels} – {estimate.maxPanels}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Rooftop Area Needed
                  </p>
                  <p className="mt-1.5 font-mono text-base font-semibold text-white sm:text-lg">
                    {estimate.minArea.toLocaleString('en-US')} –{' '}
                    {estimate.maxArea.toLocaleString('en-US')} sq ft
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Battery Sizing
                  </p>
                  <p className="mt-1.5 font-mono text-base font-semibold text-white sm:text-lg">
                    {estimate.minBatteryKwh > 0
                      ? `${estimate.minBatteryKwh} – ${estimate.maxBatteryKwh} kWh`
                      : 'None (Grid-Tied)'}
                  </p>
                </div>
              </div>

              {/* Estimated Price Range */}
              <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  Estimated System Price Range (BDT)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">
                  {formatBdt(estimate.totalMinCost)} – {formatBdt(estimate.totalMaxCost)}
                </p>
              </div>

              {!estimate.roofFitsMin && (
                <p className="mt-3 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                  Note: Your entered rooftop area ({rooftopArea} sq ft) is smaller than the
                  indicative area needed ({estimate.minArea} sq ft). We can still size a
                  partial-offset or high-efficiency layout for your available roof.
                </p>
              )}

              {/* Honest Assumptions & Disclaimer */}
              <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-white/62">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/80" />
                <p>
                  Indicative range only — assumes ~{cfg.monthlyKwhPerKw} kWh/kW monthly
                  yield and blended tariff of ৳{cfg.blendedTariffBdtPerKwh[propertyType]}/kWh.
                  Actual performance and final pricing depend on location, shading, roof
                  orientation, season, weather, equipment tier, installation quality, and
                  electricity consumption patterns.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              onClick={handleAssessmentClick}
              className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3.5 text-sm font-semibold text-[#202421] transition-all hover:bg-amber-300"
            >
              <span>Get a Personalized Solar Assessment</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

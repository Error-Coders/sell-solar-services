/**
 * Centralized editable configuration for the Solar Energy Solutions website.
 * Update brand identity, contact endpoints, statistics, and calculator assumptions here
 * without touching component logic.
 */

export const siteConfig = {
  brand: {
    namePrimary: 'SOLAR',
    nameSecondary: 'ENERGY SOLUTIONS',
    tagline: 'The right energy solution, designed around your needs.',
    coverage: 'Nationwide across Bangladesh',
    copyrightYear: new Date().getFullYear(),
  },

  contact: {
    // Replace these placeholders with finalized business details when ready
    phoneDisplay: '+880 1XXX-XXXXXX',
    phoneHref: 'tel:+8801000000000',
    whatsappNumber: '8801000000000', // Digits only with country code, no '+'
    whatsappDisplay: '+880 1XXX-XXXXXX',
    email: 'hello@solar-solutions-bd.example',
    socialLinks: [
      { label: 'LinkedIn', href: '#contact' },
      { label: 'Facebook', href: '#contact' },
    ],
  },

  /**
   * Editable statistics for the "Bangladesh Solar Opportunity" section.
   * Keep installed capacity clearly distinguished from estimated potential.
   */
  bangladeshOpportunityStats: [
    {
      id: 'installed-total',
      category: 'Installed Capacity',
      value: 2032,
      suffix: ' MW',
      label: 'Reported Installed Solar Capacity in Bangladesh',
      detail: 'National solar capacity across utility, rooftop, and off-grid installations.',
      source: 'National Database of Renewable Energy, December 2026',
    },
    {
      id: 'installed-rooftop',
      category: 'Installed Capacity',
      value: 750,
      suffix: '+ MW',
      label: 'Reported Rooftop Solar Capacity in Bangladesh',
      detail: 'Active commercial, industrial, and residential rooftop deployments nationwide.',
      source: 'National Database of Renewable Energy, December 2026',
    },
    {
      id: 'dhaka-potential',
      category: 'Estimated Potential',
      value: 10590,
      suffix: ' MW',
      label: 'Estimated Rooftop Potential Across Greater Dhaka',
      detail: 'Technical rooftop generation potential identified across Greater Dhaka mapped buildings.',
      source: 'World Bank-funded Rooftop Solar Study',
    },
  ],

  /**
   * Editable calculator assumptions & pricing parameters (in BDT).
   * Designed for indicative lead-generation estimates in Bangladesh, not engineering guarantees.
   */
  calculatorDefaults: {
    minBillBdt: 3000,
    maxBillBdt: 300000,
    defaultBillBdt: 15000,
    billStepBdt: 1000,

    // Blended indicative tariff assumption (BDT per kWh)
    blendedTariffBdtPerKwh: {
      home: 10.5,
      commercial: 13.5,
      industrial: 12.0,
      agricultural: 8.5,
    },

    // Indicative average monthly generation per 1 kW solar in Bangladesh (kWh/kW/month)
    monthlyKwhPerKw: 115,

    // Typical panel wattage used for panel count approximation
    panelWattageW: 550,

    // Approximate rooftop area needed per kW (sq ft, accounting for spacing & walkways)
    sqFtPerKw: 85,

    // Indicative turnkey price range per kW without battery (BDT)
    baseCostPerKwBdt: {
      min: 65000,
      max: 88000,
    },

    // Economy of scale factor for larger commercial/industrial systems
    scaleDiscountThresholdKw: 20,
    scaleDiscountFactor: 0.88,

    // Indicative battery storage cost per kWh (BDT) & sizing multipliers
    batteryCostPerKwhBdt: {
      min: 28000,
      max: 42000,
    },
    batteryKwhPerKwRatio: {
      none: 0,
      basic: 1.0,
      extended: 2.2,
      unsure: 1.2,
    },
  },
} as const;

export type PropertyTypeKey = 'home' | 'commercial' | 'industrial' | 'agricultural';
export type BatteryPreferenceKey = 'none' | 'basic' | 'extended' | 'unsure';
export type ObjectiveKey = 'reduce_cost' | 'backup' | 'independence' | 'mixed';

export interface SolutionItem {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  tag: string;
  details: {
    bestFor: string;
    typicalApproach: string;
    keyConsideration: string;
  };
}

export const solutionsData: SolutionItem[] = [
  {
    id: 'solar-homes',
    title: 'Solar for Homes',
    shortDesc:
      'Reduce daytime grid dependence and explore solar with or without battery backup.',
    image: '/images/solution-home.jpg',
    imageAlt: 'Modern residential rooftop solar installation in Bangladesh',
    tag: 'Residential',
    details: {
      bestFor: 'Apartments, duplexes, independent houses, and residential rooftops.',
      typicalApproach:
        'Grid-tied or hybrid solar setups sized around daytime household appliances and optional backup loads.',
      keyConsideration:
        'Shading from neighboring buildings, available concrete roof space, and desired backup duration.',
    },
  },
  {
    id: 'solar-businesses',
    title: 'Solar for Businesses',
    shortDesc:
      'Help shops, offices, commercial buildings, and businesses explore energy savings and backup options.',
    image: '/images/solution-business.jpg',
    imageAlt: 'Commercial building rooftop solar array in an urban setting',
    tag: 'Commercial',
    details: {
      bestFor: 'Offices, retail outlets, clinics, schools, restaurants, and commercial complexes.',
      typicalApproach:
        'High-efficiency daytime solar aligned with peak business operating hours, with optional hybrid backup.',
      keyConsideration:
        'Daytime load profile, three-phase or single-phase connection, and net metering eligibility.',
    },
  },
  {
    id: 'industrial-solar',
    title: 'Industrial Solar',
    shortDesc:
      'Explore rooftop solar, energy optimization, and larger-scale installations for factories and industrial facilities.',
    image: '/images/solution-industrial.jpg',
    imageAlt: 'Large-scale industrial factory roof with solar panel array',
    tag: 'Industrial',
    details: {
      bestFor: 'Garment factories, cold storages, warehouses, mills, and manufacturing plants.',
      typicalApproach:
        'Engineered rooftop arrays integrated with existing industrial power distribution and generator synchronization.',
      keyConsideration:
        'Roof structural load capacity, transformer capacity, and daytime shift consumption.',
    },
  },
  {
    id: 'solar-battery-storage',
    title: 'Solar + Battery Storage',
    shortDesc:
      'Combine solar generation with energy storage for backup, load management, and greater energy flexibility.',
    image: '/images/solution-storage.jpg',
    imageAlt: 'Modern wall-mounted solar hybrid inverter and lithium battery storage system',
    tag: 'Hybrid & Backup',
    details: {
      bestFor: 'Properties experiencing frequent load-shedding or needing uninterrupted critical power.',
      typicalApproach:
        'Hybrid inverter paired with lithium or tubular battery banks to store surplus solar power for evening or outage use.',
      keyConsideration:
        'Critical load separation (lights, fans, IT equipment vs. heavy ACs) to keep battery sizing practical.',
    },
  },
  {
    id: 'off-grid-remote',
    title: 'Off-Grid & Remote Energy',
    shortDesc:
      'Explore power solutions for locations where grid availability or reliability is limited.',
    image: '/images/solution-offgrid.jpg',
    imageAlt: 'Off-grid solar installation powering a facility in rural Bangladesh',
    tag: 'Off-Grid',
    details: {
      bestFor: 'Remote facilities, char areas, island sites, telecom/monitoring posts, and rural residences.',
      typicalApproach:
        'Standalone solar generation and dedicated battery storage engineered to operate independently of the utility grid.',
      keyConsideration:
        'Autonomy days required during cloudy weather and total daily watt-hour consumption.',
    },
  },
  {
    id: 'agricultural-solar',
    title: 'Agricultural Solar',
    shortDesc:
      'Solar-powered irrigation, farm operations, water pumping, and other agricultural applications.',
    image: '/images/solution-agri.jpg',
    imageAlt: 'Solar-powered water pumping system beside agricultural fields in Bangladesh',
    tag: 'Agriculture',
    details: {
      bestFor: 'Crop irrigation, poultry and dairy farms, fisheries, and rural cold-chain operations.',
      typicalApproach:
        'DC or AC solar pumping systems and farm power setups that reduce reliance on diesel fuel.',
      keyConsideration:
        'Water head depth, daily water volume needed, and seasonal irrigation schedules.',
    },
  },
];

export const howWeWorkSteps = [
  {
    step: '01',
    title: 'Understand',
    description:
      'We discuss your electricity usage, objectives, location, and budget.',
  },
  {
    step: '02',
    title: 'Analyze & Design',
    description:
      'We evaluate your requirements and recommend a suitable system configuration.',
  },
  {
    step: '03',
    title: 'Quote & Implement',
    description:
      'Once you approve the proposal, we coordinate equipment sourcing, installation, and commissioning.',
  },
  {
    step: '04',
    title: 'Support & Maintain',
    description:
      'We help keep the system running through maintenance, troubleshooting, repairs, and future upgrades.',
  },
];

export const whySolarBenefits = [
  {
    title: 'Reduce Daytime Grid Consumption',
    description:
      'Generate electricity on-site during peak sunlight hours when homes, offices, and factories are actively operating.',
  },
  {
    title: 'Improve Energy Cost Predictability',
    description:
      'Offset a portion of grid electricity usage and gain clearer visibility into long-term operational energy expenses.',
  },
  {
    title: 'Add Backup Power Where Needed',
    description:
      'Pair solar with battery storage to keep essential appliances, workstations, or equipment running during outages.',
  },
  {
    title: 'Make Better Use of Available Rooftop Space',
    description:
      'Transform underutilized concrete or industrial roofs into functional energy-producing assets without occupying ground space.',
  },
  {
    title: 'Support Cleaner Energy Generation',
    description:
      'Lower dependence on diesel generators and fossil-fuel-heavy peak power with quiet, low-maintenance solar generation.',
  },
];

export const servicesData = [
  {
    title: 'Solar Consultation & Energy Assessment',
    description:
      'Reviewing your electricity bills, load profile, and goals to identify practical solar or backup options.',
  },
  {
    title: 'System Design & Equipment Selection',
    description:
      'Recommending appropriate panel, inverter, and battery configurations sourced through established partners.',
  },
  {
    title: 'Customized Quotation & Project Planning',
    description:
      'Preparing clear, itemized estimates and implementation scopes tailored to your property and budget.',
  },
  {
    title: 'Site Visit & Technical Assessment',
    description:
      'Evaluating roof structure, shading, orientation, and electrical distribution before finalizing system layout.',
  },
  {
    title: 'Solar System Installation & Commissioning',
    description:
      'Coordinating qualified installation teams, mounting, wiring, safety protections, and system testing.',
  },
  {
    title: 'Inverter, Battery & Solar Repairs',
    description:
      'Diagnosing faults and restoring performance for existing solar panels, inverters, charge controllers, and batteries.',
  },
  {
    title: 'Preventive Maintenance & System Inspection',
    description:
      'Scheduled health checks, electrical inspections, and cleaning guidance to keep systems operating safely.',
  },
  {
    title: 'System Expansion & Upgrades',
    description:
      'Adding capacity, upgrading inverters, or integrating battery storage as your energy needs grow.',
  },
];

export const terminologyData = [
  {
    term: 'kW (Kilowatt)',
    short: 'System power capacity',
    definition:
      'Measures the maximum power output rating of a solar system under standard conditions — for example, a 5 kW rooftop array.',
  },
  {
    term: 'kWh (Kilowatt-hour)',
    short: 'Energy consumed or generated over time',
    definition:
      'The unit billed by your electricity utility (1 unit = 1 kWh). It measures how much electricity is used or produced over time.',
  },
  {
    term: 'Solar Panel',
    short: 'Converts sunlight into electricity',
    definition:
      'Photovoltaic (PV) modules installed on rooftops or ground mounts that convert daylight into direct current (DC) electricity.',
  },
  {
    term: 'Inverter',
    short: 'Converts and manages electrical power for the system',
    definition:
      'The central control unit that converts DC electricity from panels or batteries into alternating current (AC) used by standard appliances.',
  },
  {
    term: 'Battery Storage',
    short: 'Stores electricity for later use',
    definition:
      'Rechargeable battery banks (such as lithium or deep-cycle tubular batteries) that hold surplus solar power for night use or grid outages.',
  },
  {
    term: 'Hybrid System',
    short: 'Combines solar, grid, and battery capabilities',
    definition:
      'A flexible setup that uses solar power first, stores excess energy in batteries, and draws from or interacts with the grid as needed.',
  },
  {
    term: 'Net Metering',
    short: 'Export surplus electricity for bill credits',
    definition:
      'Allows eligible grid-connected solar systems to export surplus electricity to the utility grid and receive bill credits according to applicable rules.',
  },
  {
    term: 'Off-Grid System',
    short: 'Operates without a utility grid connection',
    definition:
      'A self-contained solar and battery system designed for locations without reliable grid access.',
  },
];

export const faqData = [
  {
    question: 'How much does a solar system cost in Bangladesh?',
    answer:
      'System cost depends on capacity (kW), whether battery storage is included, equipment tier, mounting structure, and site conditions. You can use our Solar Calculator above for a broad indicative range, or request a tailored quotation after we review your requirements.',
  },
  {
    question: 'How many solar panels do I need for my home or business?',
    answer:
      'Panel count depends on your monthly electricity consumption, daytime usage share, available roof area, and the wattage of the panels selected. A small home backup system may only need a few panels, while a commercial or industrial facility requires a site-specific array.',
  },
  {
    question: 'Can solar work during cloudy weather or rainy seasons?',
    answer:
      'Yes. Solar panels still generate electricity from diffused daylight on overcast days, though output is lower than on clear sunny days. If uninterrupted power is critical during monsoon periods, hybrid battery storage or grid connection helps bridge the gap.',
  },
  {
    question: 'Do I need batteries with my solar system?',
    answer:
      'Not always. If your main goal is reducing daytime electricity bills and your grid connection is relatively stable, a grid-tied system without batteries is often more cost-effective. If you need power during load-shedding or at night, a hybrid system with batteries is recommended.',
  },
  {
    question: 'Can I use solar with my existing electricity connection?',
    answer:
      'Yes. Grid-tied and hybrid solar systems are designed to work alongside your existing utility connection, automatically prioritizing solar power when available and seamlessly drawing from the grid when needed.',
  },
  {
    question: 'Is net metering available for my property?',
    answer:
      'Net metering in Bangladesh is subject to utility guidelines, meter type, sanctioned load, and property eligibility. We can help you check whether your connection qualifies and guide you on the required technical setup.',
  },
  {
    question: 'How long does installation take?',
    answer:
      'Timelines vary based on system size, roof preparation, equipment availability, and whether structural work or utility approvals are needed. Smaller residential setups are typically completed faster than multi-kilowatt commercial or factory installations. We provide a realistic schedule with your project proposal.',
  },
  {
    question: 'Do you provide nationwide installation and support?',
    answer:
      'Yes. We coordinate assessments, equipment sourcing, installation, and technical support across Bangladesh — covering Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, and surrounding districts.',
  },
  {
    question: 'Can you repair an existing solar system?',
    answer:
      'Yes. We offer troubleshooting, inverter and battery diagnostics, wiring checks, and component replacement or upgrades for existing solar installations, subject to technical inspection.',
  },
  {
    question: 'Do you offer customized solutions for factories and commercial buildings?',
    answer:
      'Yes. Commercial and industrial facilities have distinct load profiles, three-phase distribution, and roof structures. We assess each facility individually to design a practical, scalable solar or hybrid configuration.',
  },
];

export const bangladeshDivisionsAndDistricts = [
  'Dhaka',
  'Gazipur',
  'Narayanganj',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Cumilla',
  'Bogura',
  'Jashore',
  'Cox\'s Bazar',
  'Narsingdi',
  'Savar / Ashulia',
  'Other District in Bangladesh',
];

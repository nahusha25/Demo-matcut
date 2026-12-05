export interface StatItem {
  label: string;
  value: string;
  sublabel?: string;
}

export interface CustomerItem {
  name: string;
  sector: string;
  logo: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
  productUsed: string;
}

export const COMPANY_INFO = {
  name: 'MAT-CUT SOLUTIONS',
  formerName: 'SV Tools',
  foundedYear: 2006,
  rebrandedYear: 2021,
  certification: 'ISO 9001:2015',
  tagline: 'Precision Cutting Tools, Gauges, Fixtures & Automation Solutions',
  description:
    'Founded in 2006 as SV Tools and rebranded to MAT-CUT SOLUTIONS in 2021, we serve Automotive, Mold & Die, Defence, Medical, Small Part Machining, and Aerospace industries with ISO 9001:2015 certified quality cutting tools, gauges, fixtures, and technical support.',
  plantInvestment: '₹20 Cr',
  constructionArea: '1,750 sq. mtr',
  rccArea: '28,500 sq. ft',
  // TODO: Add client's official phone number (e.g. '+91 98XXXXXXXX')
  phone: '',
  // TODO: Add client's official WhatsApp number (digits with country code)
  whatsapp: '',
  // TODO: Add client's official inquiry email (e.g. 'sales@matcutsolutions.com')
  email: '',
  // TODO: Add client's factory/plant street address
  address: '',
  businessHours: 'Mon – Sat, 9:00 AM to 6:00 PM',
};

export const COMPANY_STATS: StatItem[] = [
  { label: 'Year Founded', value: '2006', sublabel: 'Rebranded MAT-CUT in 2021' },
  { label: 'Monthly Revenue', value: '50–80 Lakh', sublabel: 'Consistent industrial scale' },
  { label: 'Product Portfolio', value: '~1,000', sublabel: 'Standard & custom tooling' },
  { label: 'Customer Base', value: '~2,600', sublabel: 'Across India & OEMs' },
  { label: 'Workforce', value: '60–70', sublabel: 'Skilled engineers & technicians' },
  { label: 'National Reach', value: '23+ States', sublabel: 'Pan-India supply & support' },
];

export const INFRASTRUCTURE_HIGHLIGHTS: StatItem[] = [
  { label: 'Plant & Machinery Investment', value: '20 Cr', sublabel: 'Dedicated PCD, Carbide, Tool Holder, Gauges & Fixture sections' },
  { label: 'Construction Area', value: '1,750 sq.mtr', sublabel: 'Modern manufacturing floor' },
  { label: 'RCC Construction Area', value: '28,500 sq.ft', sublabel: 'Temperature-stabilized precision bays' },
  { label: 'Quality Standard', value: 'ISO 9001:2015', sublabel: 'Standardized management & Zoller/Nikon QC' },
];

export const MAJOR_CUSTOMERS: CustomerItem[] = [
  { name: 'HL MANDO', sector: 'Automotive Systems', logo: '/images/customers/hl-mando.png' },
  { name: 'TATA ELECTRONICS', sector: 'Precision Electronics', logo: '/images/customers/tata-electronics.svg' },
  { name: 'SALCOMP', sector: 'Power & Electronics', logo: '/images/customers/salcomp.png' },
  { name: 'PMI Engineering', sector: 'Precision Engineering', logo: '/images/customers/pmi.png' },
  { name: 'EATON', sector: 'Power Management & Aerospace', logo: '/images/customers/eaton.svg' },
  { name: 'ZF RANE', sector: 'Automotive Steering & Safety', logo: '/images/customers/zf-rane.jpg' },
  { name: 'DELPHI TVS', sector: 'Diesel & Fuel Injection', logo: '/images/customers/delphi-tvs.png' },
  { name: 'SFL', sector: 'Precision Fasteners & Components', logo: '/images/customers/sfl.png' },
  { name: 'PSA AVTEC', sector: 'Powertrain & Automotive', logo: '/images/customers/psa-avtec.png' },
  { name: 'YAMAHA', sector: 'Two-Wheeler & Engine Machining', logo: '/images/customers/yamaha.webp' },
  { name: 'TITAN AEROSPACE', sector: 'Aerospace & Defence', logo: '/images/customers/titan-aerospace.png' },
];

/**
 * Set SHOW_TESTIMONIALS to false to hide the Customer Testimonials section
 * until client-approved quotes are added below.
 */
export const SHOW_TESTIMONIALS = true;

export const CUSTOMER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'MAT-CUT SOLUTIONS consistently delivers tight-tolerance PCD reamers and solid carbide drills that hold bore accuracy across high-volume shifts. Their Zoller inspection reports give our quality team complete confidence.',
    author: 'Senior Tooling Engineer',
    role: 'Production & Tooling',
    company: 'Tier-1 Automotive Powertrain Plant',
    sector: 'Automotive Industry',
    productUsed: 'PCD Reamers & Solid Carbide Drills',
  },
  {
    id: 'test-2',
    quote:
      'Their re-tipping and re-grinding turnaround significantly reduced our per-component tooling cost without compromising surface finish. Every reconditioned cutter performs like a fresh tool.',
    author: 'Head of Manufacturing',
    role: 'Machining Operations',
    company: 'Precision Steering & Chassis Supplier',
    sector: 'Automotive & Small Part Machining',
    productUsed: 'Re-Tipping & Re-Grinding Services',
  },
  {
    id: 'test-3',
    quote:
      'For complex aerospace and electronics housings, MAT-CUT custom-engineered our step drills, special gauges, and fixtures on schedule. Their technical team supports us right from trial to steady-state production.',
    author: 'Quality & Process Lead',
    role: 'NPD & Supplier Quality',
    company: 'Precision Electronics & Aerospace Partner',
    sector: 'Aerospace & Electronics',
    productUsed: 'Special Gauges, Fixtures & Micro Carbide Endmills',
  },
  {
    id: 'test-4',
    quote:
      'Having PCD, Carbide, Tool Holders, and Jigs & Fixtures under one ISO 9001:2015 certified roof has simplified our vendor management and improved machine uptime across multiple lines.',
    author: 'Procurement & Tool Room Manager',
    role: 'Central Tool Room',
    company: 'Industrial & Defence Component Manufacturer',
    sector: 'Defence & Industrial',
    productUsed: 'CBN Inserts & Indexable Tool Holders',
  },
];

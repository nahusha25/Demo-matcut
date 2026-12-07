export interface SectorItem {
  id: string;
  name: string;
  description: string;
  toolingFocus: string;
}

export const SECTORS_LIST: SectorItem[] = [
  {
    id: 'automotive',
    name: 'Automotive Industry',
    description: 'High-volume powertrain, EV housing, steering, and brake component machining.',
    toolingFocus: 'PCD Reamers, CBN Inserts, Solid Carbide Drills & Custom Fixtures',
  },
  {
    id: 'defence',
    name: 'Defence Sector',
    description: 'Mission-critical precision components requiring strict metallurgical and dimensional compliance.',
    toolingFocus: 'Special Gauges, 5-Axis Machined Holders & High-Precision Carbide',
  },
  {
    id: 'aerospace',
    name: 'Aerospace Industry',
    description: 'Tight-tolerance machining of superalloys, titanium, and aerospace-grade aluminium.',
    toolingFocus: 'PCD Endmills, Micro Carbide Drills & Zoller-Certified Tooling',
  },
  {
    id: 'energy',
    name: 'Energy Sector',
    description: 'Heavy-duty machining for turbines, power generation, and fluid control assemblies.',
    toolingFocus: 'Indexable Tool Holders, Boring Bars & CT Brazed Tools',
  },
  {
    id: 'jewellery',
    name: 'Jewellery Products',
    description: 'Ultra-fine diamond finishing and micro-grooving for precious metal crafting.',
    toolingFocus: 'PCD VSR Bites & Micro-Diameter Solid Carbide Cutters',
  },
  {
    id: 'medical',
    name: 'Medical Commercial',
    description: 'Micro-machining of surgical instruments, implants, and precision medical devices.',
    toolingFocus: 'Φ0.1 mm Micro Drills, Φ0.2 mm Endmills & Burr-Free Reamers',
  },
  {
    id: 'agriculture',
    name: 'Agriculture Sector',
    description: 'Durable tooling for tractor drivetrains, hydraulics, and farm equipment manufacturing.',
    toolingFocus: 'HSS Cutters, Brazed Carbide Tools & Re-Grinding Services',
  },
  {
    id: 'mold-die',
    name: 'Mold & Die / Small Part Machining',
    description: 'Complex 3D cavity milling, hardened die finishing, and Swiss-type small part turning.',
    toolingFocus: 'Solid Carbide Ball/Endmills, CBN & Dovetail/T-Slot Cutters',
  },
];

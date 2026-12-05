export interface SubProduct {
  name: string;
  spec?: string;
  image: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  rangeBadge: string;
  summary: string;
  description: string;
  heroImage: string;
  applications: string[];
  subProducts: SubProduct[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'pcd',
    slug: 'pcd',
    name: 'Poly-Crystalline Diamond (PCD)',
    shortName: 'PCD Tools',
    rangeBadge: 'High-Wear Non-Ferrous & Composite Machining',
    summary:
      'Precision-brazed and EDM-profiled PCD reamers, inserts, drills, endmills, and VSR bites for ultra-long tool life and mirror surface finishes.',
    description:
      'Manufactured in our dedicated PCD Department using Fanuc Robocut Wire EDM, Sparkonix EDM Drilling, and EWAG RS15 / Okamoto grinding for tightest tolerances.',
    heroImage: '/images/pdf/img_02_431x431.jpg',
    applications: ['Aluminium Alloys', 'Automotive Engine Blocks', 'Aerospace Composites', 'Electronics Housings'],
    subProducts: [
      { name: 'PCD Reamer', spec: 'Multi-step & precision bore finishing', image: '/images/pdf/img_02_431x431.jpg' },
      { name: 'PCD Inserts', spec: 'ISO standard & custom geometries', image: '/images/pdf/img_04_472x446.jpg' },
      { name: 'PCD Drills', spec: 'Coolant-through & step drill profiles', image: '/images/pdf/img_06_457x293.jpg' },
      { name: 'PCD Endmill', spec: 'High-speed non-ferrous milling', image: '/images/pdf/img_08_61x271.jpg' },
      { name: 'VSR - Bite', spec: 'Precision diamond turning & grooving', image: '/images/pdf/img_09_379x261.jpg' },
    ],
  },
  {
    id: 'solid-carbide',
    slug: 'solid-carbide',
    name: 'Solid Carbide Tools',
    shortName: 'Solid Carbide',
    rangeBadge: 'Min Dia Φ0.1 mm to Max Φ25 mm',
    summary:
      '6-axis CNC ground solid carbide drills, endmills, dovetail cutters, and T-slot cutters engineered on ANCA MX5 Linear, Rollomatic, and Widma machines.',
    description:
      'From micro-machining at Φ0.1 mm up to heavy-duty Φ25 mm cutters with facet, multi-facet, and radial relief drill points and multi-flute geometries.',
    heroImage: '/images/pdf/img_10_883x542.jpg',
    applications: ['Mold & Die', 'Medical Components', 'Automotive Powertrain', 'Small Part Machining'],
    subProducts: [
      { name: 'Solid Carbide Drills', spec: 'Φ0.1 mm – 25 mm | Facet & Multi-Facet Points', image: '/images/pdf/img_10_883x542.jpg' },
      { name: 'Solid Carbide Endmills', spec: 'Φ0.2 mm – 25 mm | Micro & High-Performance', image: '/images/pdf/img_11_878x552.jpg' },
      { name: 'Dovetail & T-Slot Cutters', spec: 'Φ0.5 mm – 25 mm | Custom Angles & Profiles', image: '/images/pdf/img_12_900x562.jpg' },
    ],
  },
  {
    id: 'hss',
    slug: 'hss',
    name: 'High Speed Steel (HSS)',
    shortName: 'HSS Tools',
    rangeBadge: 'Standard & Form-Relieved Cutters',
    summary:
      'Comprehensive range of HSS drills, reamers, end mills, center drills, woodruff cutters, tree panning cutters, and side & face cutters.',
    description:
      'Precision heat-treated and ground HSS rotary cutting tools for general engineering, slotting, keyway cutting, and heavy-stock removal.',
    heroImage: '/images/pdf/img_13_274x64.jpg',
    applications: ['General Engineering', 'Agriculture Equipment', 'Gear & Keyway Slotting', 'Maintenance Shops'],
    subProducts: [
      { name: 'HSS Drill', spec: 'Jobber, stub & taper shank', image: '/images/pdf/img_13_274x64.jpg' },
      { name: 'HSS Reamer', spec: 'Chucking, hand & machine reamers', image: '/images/pdf/img_15_620x210.jpg' },
      { name: 'HSS End Mill', spec: 'Roughing & finishing flutes', image: '/images/pdf/img_20_226x128.jpg' },
      { name: 'Center Drill', spec: 'Type A, B & R center holes', image: '/images/pdf/img_16_266x200.jpg' },
      { name: 'Woodruff Cutter', spec: 'Keyseat & slot milling', image: '/images/pdf/img_24_357x253.jpg' },
      { name: 'Tree Panning Cutter', spec: 'Trepanning & annular cutting', image: '/images/pdf/img_25_313x254.jpg' },
      { name: 'Side Face Cutter', spec: 'Staggered & straight tooth', image: '/images/pdf/img_26_234x166.jpg' },
    ],
  },
  {
    id: 'cbn',
    slug: 'cbn',
    name: 'Cubic Boron Nitride (CBN)',
    shortName: 'CBN Tools',
    rangeBadge: 'Hard Turning & Ferrous Super-Abrasive',
    summary:
      'CBN inserts, VSR bites, and CBN reamers built for hardened steels, cast iron, and high-temperature alloys.',
    description:
      'Delivering thermal stability and extreme abrasion resistance for finish hard-turning and precision bore reaming in automotive and aerospace.',
    heroImage: '/images/pdf/img_27_584x409.jpg',
    applications: ['Hardened Steel (>45 HRC)', 'Cast Iron Brake & Engine Parts', 'Bearing Races', 'Aerospace Alloys'],
    subProducts: [
      { name: 'CBN Insert', spec: 'Brazed & solid CBN geometries', image: '/images/pdf/img_27_584x409.jpg' },
      { name: 'VSR Bite (CBN)', spec: 'Precision hard-turning tool bit', image: '/images/pdf/img_30_522x313.jpg' },
      { name: 'CBN Reamer', spec: 'High-accuracy hardened bore finishing', image: '/images/pdf/img_31_473x312.jpg' },
    ],
  },
  {
    id: 'ct-brazed',
    slug: 'ct-brazed',
    name: 'CT – Brazed Tools',
    shortName: 'CT Brazed Tools',
    rangeBadge: 'Brazed Carbide Tip Specials',
    summary:
      'Custom brazed carbide tip tools, form cutters, and multi-diameter stepped tools tailored to part drawings.',
    description:
      'Cost-effective rigid steel bodies with precision-brazed tungsten carbide tips ground to exact customer profiles.',
    heroImage: '/images/pdf/img_32_576x310.jpg',
    applications: ['Special Form Profiles', 'Valve & Pump Components', 'Castings Machining', 'Automotive Brackets'],
    subProducts: [
      { name: 'Brazed Carbide Tip Tools', spec: 'Custom form, step & chamfer cutters', image: '/images/pdf/img_32_576x310.jpg' },
      { name: 'Brazed Milling & Counterbore Cutters', spec: 'Multi-flute brazed assemblies', image: '/images/pdf/img_33_404x310.jpg' },
    ],
  },
  {
    id: 'tool-holder',
    slug: 'tool-holder',
    name: 'Tool Holder & Cutter',
    shortName: 'Tool Holders',
    rangeBadge: '5-Axis VMC Machined Holders & Boring Bars',
    summary:
      'Indexable tool holders, special tools & boring bars, and cutting tool holders machined on our BFW 5-Axis VMC.',
    description:
      'High-rigidity tool holding systems and custom indexable cartridges engineered for vibration-free machining and repeatable runout.',
    heroImage: '/images/pdf/img_38_618x389.jpg',
    applications: ['CNC Turning Centers', '5-Axis VMC', 'Deep Bore Machining', 'Face & Shoulder Milling'],
    subProducts: [
      { name: 'Indexable Tool Holder', spec: 'External & internal turning holders', image: '/images/pdf/img_34_202x203.jpg' },
      { name: 'Special Tools & Boring Bar', spec: 'Custom combination & anti-vibration bars', image: '/images/pdf/img_38_618x389.jpg' },
      { name: 'Cutting Tool Holder', spec: 'Indexable milling & face cutter bodies', image: '/images/pdf/img_41_549x510.jpg' },
    ],
  },
  {
    id: 'special-gauges',
    slug: 'special-gauges',
    name: 'Special Gauges',
    shortName: 'Special Gauges',
    rangeBadge: 'Precision Metrology & Go/No-Go',
    summary:
      'Custom-engineered plug, ring, snap, taper, and multi-parameter inspection gauges verified with Nikon & Zoller metrology.',
    description:
      'Designed and ground to micron-level tolerances in our dedicated Gauges Section to guarantee zero-defect part inspection on your shop floor.',
    heroImage: '/images/pdf/img_61_585x469.jpg',
    applications: ['In-Process Shop Inspection', 'Final QC Validation', 'Aerospace & Defence', 'Automotive Powertrain'],
    subProducts: [
      { name: 'Custom Precision Gauges', spec: 'Plug, ring, relation & receiver gauges', image: '/images/pdf/img_61_585x469.jpg' },
    ],
  },
  {
    id: 'jigs-fixtures',
    slug: 'jigs-fixtures',
    name: 'Jigs and Fixtures',
    shortName: 'Jigs & Fixtures',
    rangeBadge: 'Workholding & Automation Ready',
    summary:
      'Custom hydraulic, pneumatic, and mechanical machining & inspection fixtures built on 5-axis CNC machining centers.',
    description:
      'Engineered for rapid clamping, repeatable datum accuracy, and seamless integration into automated CNC production lines.',
    heroImage: '/images/pdf/img_55_697x709.jpg',
    applications: ['VMC / HMC Workholding', 'Automated Production Lines', 'Inspection Fixtures', 'Welding & Assembly'],
    subProducts: [
      { name: 'Machining & Automation Fixtures', spec: '5-axis machined custom workholding', image: '/images/pdf/img_55_697x709.jpg' },
    ],
  },
];

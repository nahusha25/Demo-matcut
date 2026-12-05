export interface MachineSpec {
  id: string;
  department: 'pcd' | 'carbide' | 'tool-holder' | 'quality';
  name: string;
  model: string;
  make?: string;
  image: string;
  specs: string[];
}

export const MASTER_MACHINE_LIST: string[] = [
  'ANCA Tool & Cutter Grinder Machine with Robocut Accessories',
  'FANUC Robocut Machine (Japan)',
  'EWAG RS15 (PCD Grinding M/c, Switzerland)',
  'OKAMOTO M/c for Surface Grinding (Japan)',
  'ZOLLER Smart Tool Pre-setter & Measuring M/c (Germany)',
  'NIKON Measuring Microscope (Japan)',
  'NIKON Profile Projector (Japan)',
  'Bharat Fritz (BFW) Universal Milling Machine',
  'CNC Tool & Cutter 6-Axis Grinder',
  'Tool & Cutter Grinder',
  'Optical Profile Grinder',
  'Centerless Grinding Machine',
  'WEDM Robocut Machine',
  'ZOLLER (Germany) Tool Inspection Machine',
  'DYNASCAN (India) Profile Projector Horizontal',
  'KEYENCE Japan (LS-7601, LS-7070M, LS-C3A, LS-C3AM, LS-H1W CCD)',
  'Fibre Laser Marking — Angel Machines (India)',
];

export const DEPARTMENT_TABS = [
  { id: 'pcd', label: 'PCD Department', count: 5 },
  { id: 'carbide', label: 'Carbide Section', count: 6 },
  { id: 'tool-holder', label: 'Tool Holder Section', count: 1 },
  { id: 'quality', label: 'Quality Check Lab', count: 9 },
] as const;

export const DEPARTMENT_MACHINES: MachineSpec[] = [
  // PCD DEPARTMENT
  {
    id: 'pcd-fanuc',
    department: 'pcd',
    name: 'High Precision Wire Cut Machine',
    model: 'FANUC ROBOCUT Alpha-C400iB (Series 31i-WB)',
    make: 'FANUC (Japan)',
    image: '/images/pdf/img_44_640x731.jpg',
    specs: [
      'Wire Size: 0.2 mm',
      'Application: Cutting of PCD & CBN blanks as per profile',
      'AWF2 (Auto Wire Feeding)',
      'Submerged 5-axis standard machine with AWF',
    ],
  },
  {
    id: 'pcd-sparkonix',
    department: 'pcd',
    name: 'Automated EDM Drilling M/c',
    model: 'Sparkonix EDM',
    make: 'Sparkonix',
    image: '/images/pdf/img_45_640x720.jpg',
    specs: [
      'Application: Precision EDM Drilling',
      'Electrode Pipe Diameter: 0.3 to 3.0 mm',
      'Max Drilling Depth: 300 mm',
      'Shut Height: 80 mm',
      'Deformation-free machine with high stability & accuracy',
    ],
  },
  {
    id: 'pcd-okamoto',
    department: 'pcd',
    name: 'Tight Tolerance Surface Grinder',
    model: 'ACC-450DXA (450 × 150 mm) Full Automatic (3-Axes)',
    make: 'Okamoto (Japan)',
    image: '/images/pdf/img_46_640x720.jpg',
    specs: [
      'Table / Grinding Capacity: 450 × 150 mm',
      'Full Automatic 3-Axis operation',
      'Application: Surface grinding in tight tolerances',
      '415V, 50Hz, 3-Phase AC Supply',
    ],
  },
  {
    id: 'pcd-micrometric',
    department: 'pcd',
    name: 'Cylindrical Grinding Machine',
    model: 'Micrometric GCE/U350',
    make: 'Micrometric',
    image: '/images/pdf/img_47_640x720.jpg',
    specs: [
      'Swing Diameter: 350 mm | Admit Between Centres: 500/800/1200 mm (ABC 630 mm)',
      'Max Grinding Wheel Φ × Width: 400(500) × 50(80) mm',
      'Wheel Surface Speed: 33 (45) m/sec',
      'Grinding OD: Min 6 mm – Max 160 mm | ID: Min 6 mm – Max 140 mm',
    ],
  },
  {
    id: 'pcd-od-grinder',
    department: 'pcd',
    name: 'OD Grinding M/C',
    model: 'PCD Department OD Grinding Machine',
    make: 'PCD Section',
    image: '',
    specs: [
      'Dedicated outer-diameter precision grinding for PCD & CBN tool shanks',
      'Installed in the PCD Department alongside Wire EDM & Surface Grinding',
    ],
  },

  // CARBIDE SECTION
  {
    id: 'carbide-anca',
    department: 'carbide',
    name: 'CNC / ANCA Machine (2 Units)',
    model: 'ANCA MX5 LINEAR (Serial No. 152429)',
    make: 'ANCA',
    image: '/images/pdf/img_48_598x724.jpg',
    specs: [
      'Handles standard & custom drill points via ANCA Standard Software',
      'Facet drill point & Multi-Facet drill points',
      'Radial relief drill point & Multiple flutes',
      'Also supported by 4 Rollomatic & 1 Widma machines in Carbide Section',
    ],
  },
  {
    id: 'carbide-tgt',
    department: 'carbide',
    name: 'CNC TGT 6-Axis Machine',
    model: 'CNC TGT 6-Axis',
    make: 'TGT',
    image: '/images/pdf/img_49_640x720.jpg',
    specs: [
      '6-Axis CNC Tool & Cutter Grinding',
      'Diameter Range: Φ2 mm to Φ55 mm',
      'High-precision flute & profile grinding',
    ],
  },
  {
    id: 'carbide-micrometric',
    department: 'carbide',
    name: 'Micrometric Grinding Machines',
    model: 'GCU 350×500 & ECO 200 E',
    make: 'Micrometric',
    image: '/images/pdf/img_50_580x353.jpg',
    specs: [
      'Grinding Diameter (OD): Min 6 mm to Max 160 mm',
      'Grinding Diameter (ID): Min 6 mm to Max 140 mm',
      'Admit Between Centre (ABC): 630 mm',
    ],
  },
  {
    id: 'carbide-koebau',
    department: 'carbide',
    name: 'Centerless Grinding Machine',
    model: 'Koebau Multimat',
    make: 'Koebau Multimat',
    image: '/images/pdf/img_53_572x343.jpg',
    specs: [
      'Length Range: 50 mm to 300 mm',
      'High-concentricity carbide blank preparation',
    ],
  },
  {
    id: 'carbide-parting',
    department: 'carbide',
    name: 'Parting Machine – Semiautomatic',
    model: 'Machinnomation Semiautomatic',
    make: 'Machinnomation',
    image: '/images/pdf/img_54_656x437.jpg',
    specs: [
      'Diameter Range: Φ1.0 mm to Φ50 mm',
      'Cut Length Range: 5 mm to 300 mm',
    ],
  },
  {
    id: 'carbide-fleet',
    department: 'carbide',
    name: 'Rollomatic & Widma Fleet',
    model: '4× Rollomatic + 1× Widma',
    make: 'Rollomatic / Widma',
    image: '',
    specs: [
      '4 Rollomatic CNC grinding machines for micro & precision carbide tools',
      '1 Widma CNC tool & cutter grinder',
      'Dedicated Tool & Cutter grinding bays',
    ],
  },

  // TOOL HOLDER SECTION
  {
    id: 'holder-bfw',
    department: 'tool-holder',
    name: '5-Axis Vertical Machining Centre (VMC)',
    model: 'BFW Agni+Bmv 45 TC 24 (5-Axis) with U Cam',
    make: 'Bharat Fritz Werner (BFW)',
    image: '/images/pdf/img_55_697x709.jpg',
    specs: [
      'Table Size: 800 × 500 mm',
      'Axis Travel: X = 600 mm | Y = 500 mm | Z = 500 mm',
      'Rotary Axes (U Cam): A-axis = 360° | B-axis = -90° to +15°',
      'Dedicated to custom tool holders, boring bars & precision fixtures',
    ],
  },

  // QUALITY CHECK LAB
  {
    id: 'qc-zoller',
    department: 'quality',
    name: 'Zoller Smart Check 450',
    model: 'Zoller smartCheck 450 (Germany)',
    make: 'ZOLLER (Germany)',
    image: '/images/pdf/img_59_850x960.jpg',
    specs: [
      'Automated CNC tool inspection & pre-setting',
      'Micron-level measurement of rake, clearance, runout & step lengths',
      'Full digital inspection reports per tool batch',
    ],
  },
  {
    id: 'qc-nikon',
    department: 'quality',
    name: 'Nikon Measuring Microscope & E-Max',
    model: 'Nikon Microscope / E-Max / Profile Projector',
    make: 'NIKON (Japan)',
    image: '/images/pdf/img_58_690x960.jpg',
    specs: [
      'High-magnification optical edge & surface inspection',
      'Non-contact 2D/3D geometry verification',
    ],
  },
  {
    id: 'qc-projector',
    department: 'quality',
    name: 'Profile Projectors (Mitutoyo / Nikon / DynaScan)',
    model: 'Optical & Horizontal Profile Projectors',
    make: 'Nikon / Mitutoyo / DynaScan',
    image: '/images/pdf/img_57_728x960.jpg',
    specs: [
      'Digital readout profile verification',
      'Form tool, angle & radius validation',
    ],
  },
  {
    id: 'qc-laser',
    department: 'quality',
    name: 'Fibre Laser Marking Machine',
    model: 'Angel Machines (India)',
    make: 'Angel Machines',
    image: '/images/pdf/img_58_690x960.jpg',
    specs: [
      'Permanent part numbering, batch traceability & customer branding',
      'High-contrast marking on carbide, HSS & tool steel shanks',
    ],
  },
  {
    id: 'qc-bench',
    department: 'quality',
    name: 'Bench Center & Hardness Tester',
    model: 'Precision Bench Center & Hardness Tester',
    make: 'QC Metrology',
    image: '/images/pdf/img_61_585x469.jpg',
    specs: [
      'Concentricity & runout verification between centers',
      'Material hardness validation & Dial/Carbide Slip Gauges',
    ],
  },
  {
    id: 'qc-keyence',
    department: 'quality',
    name: 'Keyence CCD & Laser Micrometers',
    model: 'LS-7601, LS-7070M, LS-C3A, LS-C3AM, LS-H1W CCD',
    make: 'KEYENCE (Japan)',
    image: '',
    specs: [
      'Ultra-high-speed non-contact outer diameter measurement',
      'Sub-micron repeatability for micro drills & carbide blanks',
    ],
  },
  {
    id: 'qc-dynascan',
    department: 'quality',
    name: 'DynaScan Horizontal Profile Projector',
    model: 'DYNASCAN (India)',
    make: 'DYNASCAN',
    image: '',
    specs: [
      'Horizontal optical profile projection for cutting tool geometry',
    ],
  },
  {
    id: 'qc-nikon-emax',
    department: 'quality',
    name: 'Nikon E-Max',
    model: 'NIKON E-MAX',
    make: 'NIKON (Japan)',
    image: '',
    specs: [
      'Precision optical measuring & edge-profile inspection',
    ],
  },
  {
    id: 'qc-slip-gauge',
    department: 'quality',
    name: 'Dial & Carbide Slip Gauge',
    model: 'Dial & Carbide Slip Gauge Set',
    make: 'QC Metrology',
    image: '',
    specs: [
      'Reference calibration & dimensional verification for gauges and fixtures',
    ],
  },
];

export interface ServiceItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  processSteps: string[];
  benefits: string[];
  image: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 're-lapping',
    name: 'Re-Lapping',
    tagline: 'Precision Surface & Edge Restoration',
    description:
      'Controlled abrasive lapping using charged lapping plates and calibrated slurries to restore cutting edge sharpness, flatness, and surface finish on PCD and CBN inserts.',
    processSteps: [
      'Incoming microscopic & Zoller edge inspection',
      'Precision lapping on flat/conditioned plates',
      'Optical profile & surface finish verification',
    ],
    benefits: [
      'Extends super-abrasive insert life across multiple cycles',
      'Maintains original rake and clearance geometry',
      'Consistent mirror-finish cutting edge quality',
    ],
    image: '/images/pdf/img_42_636x209.jpg',
  },
  {
    id: 're-tipping',
    name: 'Re-Tipping',
    tagline: 'Used Tip → Tip Removed → New Tip',
    description:
      'Complete braze-replacement of worn or chipped PCD, CBN, and Carbide tips on your existing tool bodies—restoring full factory performance at a fraction of new tool cost.',
    processSteps: [
      'A — Used Tip inspection & pocket cleaning',
      'B — Tip Removed via controlled de-brazing',
      'C — New Tip vacuum/induction brazed & precision ground',
    ],
    benefits: [
      'Reuses expensive custom tool shanks and holders',
      '40–60% cost savings compared to new special tools',
      'Verified on Zoller Smart Check 450 & Nikon projectors',
    ],
    image: '/images/pdf/img_43_708x274.jpg',
  },
  {
    id: 're-grinding',
    name: 'Re-Grinding',
    tagline: '6-Axis CNC Flute & Point Resharpening',
    description:
      'CNC re-grinding of solid carbide drills, endmills, reamers, and HSS cutters on ANCA MX5 Linear, Rollomatic, and Widma 6-axis tool & cutter grinders.',
    processSteps: [
      'Runout & wear measurement before grinding',
      '6-axis CNC flute, relief & point geometry restoration',
      'Laser marking & final Nikon / Zoller QC sign-off',
    ],
    benefits: [
      'Restores original facet, multi-facet & radial relief points',
      'Predictable tool life comparable to brand-new tooling',
      'Fast turnaround to keep production lines running',
    ],
    image: '/images/pdf/img_48_598x724.jpg',
  },
];

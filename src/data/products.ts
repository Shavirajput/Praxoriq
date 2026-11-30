export type ProductCategory =
  | 'Wireless Audio'
  | 'Smart Desk'
  | 'Charging Equipment'
  | 'Portable Electronics'
  | 'Productivity Gadgets';

export type FinishOption = {
  id: 'midnight' | 'titanium' | 'obsidian';
  name: string;
  hex: string;
};

export type ProductSpecGroup = {
  category: 'Core Performance' | 'Power & Connectivity' | 'Materials & Build';
  rows: { label: string; value: string }[];
};

export type ThreeModelType = 'headphones' | 'gan-hub' | 'earbuds';

export type Product = {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  tagline: string;
  description: string;
  keyMetric: string;
  highlightLabel?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  image?: string;
  gallery?: string[];
  visualType:
    | 'photo'
    | 'speaker'
    | 'charging-station'
    | 'adapter-100w'
    | 'adapter-65w'
    | 'cable'
    | 'power-bank'
    | 'travel-kit'
    | 'usbc-hub'
    | 'travel-adapter'
    | 'keyboard'
    | 'mouse'
    | 'portable-monitor'
    | 'webcam';
  threeModel?: ThreeModelType;
  finishes: FinishOption[];
  protocolTags: string[];
  highlights: string[];
  inTheBox: string[];
  specs: ProductSpecGroup[];
  comparisonSpecs: {
    primaryUse: string;
    architecture: string;
    keyFeature: string;
    batteryOrPower: string;
    connectivity: string;
    chassis: string;
    weight: string;
    warranty: string;
  };
};

export type BundleDeal = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  productIds: string[];
  bundlePrice: number;
  regularPrice: number;
  image: string;
};

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Praxoriq_logo__69626e87.png',
  heroWorkspace: '/src/assets/images/hero_flagship_workspace_1796024036442.jpg',
  craftsmanshipMacro: '/src/assets/images/editorial_berlin_craftsmanship_1796024043905.jpg',
  headphonesStudio: '/src/assets/images/product_soundstage_headphones_1796024037078.jpg',
  earbudsStudio: '/src/assets/images/product_pulse_earbuds_1796024043538.jpg',
  ganHubStudio: '/src/assets/images/product_apex_gan_hub_1796024041466.jpg',
  deskEcosystemStudio: '/src/assets/images/product_desk_ecosystem_1796024042470.jpg',
} as const;

export const CATEGORIES: ProductCategory[] = [
  'Wireless Audio',
  'Smart Desk',
  'Charging Equipment',
  'Portable Electronics',
  'Productivity Gadgets',
];

const FINISH_MIDNIGHT: FinishOption = { id: 'midnight', name: 'Midnight Black', hex: '#141B2D' };
const FINISH_TITANIUM: FinishOption = { id: 'titanium', name: 'Brushed Titanium', hex: '#9BA4B5' };
const FINISH_OBSIDIAN: FinishOption = { id: 'obsidian', name: 'Graphite Slate', hex: '#2B3344' };

export const PRODUCTS: Product[] = [
  {
    id: 'soundstage-one',
    sku: 'PRX-SS1-BLK',
    name: 'SoundStage One Wireless Headphones',
    shortName: 'SoundStage One',
    category: 'Wireless Audio',
    price: 429,
    compareAtPrice: 489,
    tagline: 'Lossless studio fidelity with -48dB adaptive hybrid acoustic isolation.',
    description:
      'Engineered in Berlin for uninterrupted deep work and transcontinental transit. SoundStage One pairs custom 50mm carbon-graphene drivers with CNC-machined Grade 5 titanium yokes and seamless 4-device multipoint switching.',
    keyMetric: '-48dB ANC · 60h Battery',
    highlightLabel: 'Flagship',
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    featured: true,
    image: BRAND_ASSETS.headphonesStudio,
    gallery: [
      BRAND_ASSETS.headphonesStudio,
      BRAND_ASSETS.heroWorkspace,
      BRAND_ASSETS.craftsmanshipMacro,
    ],
    visualType: 'photo',
    threeModel: 'headphones',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM, FINISH_OBSIDIAN],
    protocolTags: ['Bluetooth 5.4', 'USB-C Lossless DAC', 'Multipoint 4x'],
    highlights: [
      '50mm carbon-graphene dynamic drivers with 5Hz–45kHz response',
      '-48dB adaptive hybrid ANC powered by 8 MEMS microphones',
      '60-hour endurance with 15-minute rapid charge for 8 hours playback',
      'Seamless 4-device switching across laptop, tablet, phone, and workstation',
    ],
    inTheBox: [
      'SoundStage One Wireless Headphones',
      'Ballistic nylon travel vault',
      '1.5m braided USB-C to USB-C DAC audio & charging cable',
      '3.5mm gold-plated studio reference cable',
      'Calibration report & quick start guide',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Transducer', value: '50mm Carbon-Graphene Driver' },
          { label: 'Frequency Response', value: '5 Hz – 45,000 Hz' },
          { label: 'Active Noise Cancellation', value: '-48 dB Adaptive Hybrid ANC' },
          { label: 'THD (1kHz, 100dB)', value: '< 0.02%' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Battery Runtime (ANC On)', value: '60 Hours' },
          { label: 'Fast Charge', value: '15 min = 8 Hours' },
          { label: 'Wireless Standard', value: 'Bluetooth 5.4 · LDAC · aptX Lossless' },
          { label: 'Multipoint Pairing', value: '4 Active Devices Simultaneous' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Headband & Yokes', value: 'Grade 5 CNC Titanium Alloy' },
          { label: 'Ear Cushions', value: 'Magnetic Cooling Memory Foam' },
          { label: 'Weight', value: '265 g' },
          { label: 'Warranty', value: '3-Year Titanium Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Deep Focus Studio & Long-Haul Travel',
      architecture: '50mm Carbon-Graphene Over-Ear',
      keyFeature: '-48dB Adaptive Hybrid ANC',
      batteryOrPower: '60 Hours (ANC On) · 15m = 8h',
      connectivity: 'BT 5.4 · LDAC · USB-C 24-bit DAC',
      chassis: 'CNC Grade 5 Titanium & Anodized Aluminum',
      weight: '265 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'pulse-earbuds-pro',
    sku: 'PRX-EB2-TIT',
    name: 'Pulse Earbuds Pro',
    shortName: 'Pulse Earbuds Pro',
    category: 'Wireless Audio',
    price: 249,
    tagline: 'Compact titanium-cased earbuds with bone-conduction call clarity.',
    description:
      'Designed for agile commutes, hybrid calls, and pocketable focus. Dual coaxial drivers deliver balanced reference sound while bone-conduction voice sensors isolate speech in busy cafes and airports.',
    keyMetric: '-42dB ANC · 36h Total',
    highlightLabel: 'Bestseller',
    rating: 4.8,
    reviewCount: 286,
    inStock: true,
    featured: true,
    image: BRAND_ASSETS.earbudsStudio,
    gallery: [BRAND_ASSETS.earbudsStudio, BRAND_ASSETS.craftsmanshipMacro],
    visualType: 'photo',
    threeModel: 'earbuds',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['Bluetooth 5.4', 'Qi2 Wireless Case', 'IPX7'],
    highlights: [
      '11mm coaxial micro-woofer + balanced tweeter acoustic stack',
      'Brushed anodized titanium pocket charging case with Qi2 magnetic charging',
      'Bone-conduction voice pickup filters wind and background chatter',
      'IPX7 weather & sweat resistance with 36 hours total battery life',
    ],
    inTheBox: [
      'Pulse Earbuds Pro (Left & Right)',
      'Brushed Titanium Qi2 Charging Case',
      '4 pairs liquid silicone ear tips + 2 pairs memory foam tips',
      '0.5m braided USB-C charging cable',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Driver Architecture', value: '11mm Dual Coaxial Dynamic' },
          { label: 'Noise Cancellation', value: '-42 dB Smart Ambient ANC' },
          { label: 'Voice Pickups', value: 'Dual Bone-Conduction + 4 Beamforming Mics' },
          { label: 'Water Resistance', value: 'IPX7 (Earbuds)' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Battery Life', value: '8.5h Buds + 27.5h Case (36h Total)' },
          { label: 'Fast Charge', value: '5 min = 2 Hours' },
          { label: 'Wireless Codecs', value: 'LDAC · aptX Adaptive · LC3+' },
          { label: 'Multipoint', value: '3 Simultaneous Devices' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Charging Case', value: 'Brushed Titanium Shell' },
          { label: 'Weight', value: '5.2 g per bud / 46 g case' },
          { label: 'Case Charging', value: 'USB-C & Qi2 Magnetic Wireless' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Commute, Calls & Agile Mobility',
      architecture: '11mm Coaxial In-Ear True Wireless',
      keyFeature: '-42dB ANC + Bone-Conduction Mic',
      batteryOrPower: '36 Hours Total · Qi2 Case',
      connectivity: 'BT 5.4 · LDAC · 3-Device Multipoint',
      chassis: 'Brushed Titanium Case & Matte Polymer Buds',
      weight: '5.2 g / 46 g case',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'apex-140w-gan-hub',
    sku: 'PRX-APX-140',
    name: 'Apex 140W Multi-Device Charging Hub',
    shortName: 'Apex 140W GaN Hub',
    category: 'Charging Equipment',
    price: 189,
    tagline: 'Four-port GaN desktop power matrix with real-time wattage display.',
    description:
      'Replace four tangled power bricks with one thermally balanced desktop hub. Built with fifth-generation Gallium Nitride circuitry and a vapor-chamber aluminum enclosure that powers two laptops, a tablet, and a phone simultaneously.',
    keyMetric: '140W PD 3.1 · 4× USB-C',
    highlightLabel: 'New Release',
    rating: 4.9,
    reviewCount: 194,
    inStock: true,
    featured: true,
    image: BRAND_ASSETS.ganHubStudio,
    gallery: [BRAND_ASSETS.ganHubStudio, BRAND_ASSETS.heroWorkspace],
    visualType: 'photo',
    threeModel: 'gan-hub',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['PD 3.1 140W', 'GaN V Thermal', '4-Port Dynamic'],
    highlights: [
      '140W USB-C PD 3.1 single-port output charges 16-inch workstations at full speed',
      'Intelligent per-port power arbitration with tinted glass live wattage display',
      'Internal copper vapor chamber keeps surface temps 18°C cooler than conventional bricks',
      'Includes detachable 2m AC power cord and 240W braided USB-C cable',
    ],
    inTheBox: [
      'Apex 140W GaN Charging Hub',
      '1.5m Braided 240W USB-C Cable',
      '2.0m Detachable Regional AC Power Cord (EU/US)',
      'Non-slip micro-suction desktop base pad',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Total Max Output', value: '140W Continuous' },
          { label: 'Port Configuration', value: '4 × USB-C (PD 3.1 / PPS)' },
          { label: 'Conversion Efficiency', value: '94.8% GaN V Architecture' },
          { label: 'Display', value: 'Tinted Glass OLED Wattage Readout' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'C1 / C2 Single Output', value: 'Up to 140W (28V / 5A)' },
          { label: 'Dual Laptop Split', value: '100W + 40W or 70W + 70W' },
          { label: 'Input Voltage', value: '100–240V ~ 50/60Hz Global' },
          { label: 'Protection', value: 'Over-temp, Surge & Ripple Shield' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Enclosure', value: 'CNC Anodized Aluminum Unibody' },
          { label: 'Thermal Core', value: 'Micro-etched Copper Vapor Chamber' },
          { label: 'Weight', value: '340 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Desktop Multi-Laptop Power Hub',
      architecture: 'GaN V 4-Port PD 3.1 Matrix',
      keyFeature: 'Live OLED Wattage Display',
      batteryOrPower: '140W Max Continuous Output',
      connectivity: '4 × USB-C PD 3.1 / PPS',
      chassis: 'Anodized Aluminum + Vapor Chamber',
      weight: '340 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'aero-laptop-stand',
    sku: 'PRX-ALS-01',
    name: 'Aero Billet Aluminum Laptop Stand',
    shortName: 'Aero Laptop Stand',
    category: 'Smart Desk',
    price: 129,
    tagline: 'Precision-milled 6061 aluminum riser engineered for posture and airflow.',
    description:
      'Cut from a single architectural profile of bead-blasted aluminum, Aero elevates your display to ergonomic eye level while channeling heat away from high-load laptops and routing cables cleanly out of sight.',
    keyMetric: '18° Ergonomic Tilt · 13"–17"',
    highlightLabel: 'Studio Essential',
    rating: 4.9,
    reviewCount: 238,
    inStock: true,
    featured: true,
    image: BRAND_ASSETS.deskEcosystemStudio,
    gallery: [BRAND_ASSETS.deskEcosystemStudio, BRAND_ASSETS.heroWorkspace],
    visualType: 'photo',
    finishes: [FINISH_TITANIUM, FINISH_MIDNIGHT],
    protocolTags: ['CNC 6061 Alloy', 'Passive Cooling', 'Cable Channel'],
    highlights: [
      'Elevates laptops 155mm for neutral cervical alignment',
      'Open-frame thermal bridge improves laptop airflow by 34%',
      'High-friction medical-grade silicone contact strips protect chassis finish',
      'Supports 13-inch ultrabooks up to 17-inch mobile workstations (10 kg load)',
    ],
    inTheBox: [
      'Aero Billet Aluminum Laptop Stand',
      'Magnetic rear cable organizer clip',
      'Microfiber care cloth',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Compatibility', value: '13" to 17" Laptops & Tablets' },
          { label: 'Elevation Angle', value: '18° Fixed Ergonomic Geometry' },
          { label: 'Max Load Capacity', value: '10 kg Verified Static' },
          { label: 'Thermal Clearance', value: '82% Open Underside Airflow' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Cable Management', value: 'Integrated Rear Pass-Through Slot' },
          { label: 'Under-Stand Clearance', value: 'Fits Full-Size Keyboard & Hub' },
          { label: 'Base Stabilization', value: 'Weighted Anti-Vibration Silicone' },
          { label: 'Assembly', value: 'Zero-Screw Monoblock' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Material', value: '5mm 6061-T6 Bead-Blasted Aluminum' },
          { label: 'Dimensions', value: '254 × 238 × 155 mm' },
          { label: 'Weight', value: '780 g' },
          { label: 'Warranty', value: '5-Year Structural Guarantee' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Ergonomic Desk Elevation & Cooling',
      architecture: 'Monoblock CNC 6061 Aluminum',
      keyFeature: 'Open Thermal Bridge + Cable Channel',
      batteryOrPower: 'Passive Structural Hardware',
      connectivity: 'Fits 13"–17" Devices',
      chassis: '5mm Bead-Blasted Aluminum',
      weight: '780 g',
      warranty: '5-Year Structural',
    },
  },
  {
    id: 'lumen-smart-lamp',
    sku: 'PRX-LMN-04',
    name: 'Lumen Circadian Smart Desk Lamp',
    shortName: 'Lumen Smart Lamp',
    category: 'Smart Desk',
    price: 159,
    tagline: 'CRI 98+ asymmetric desk optics with automatic circadian color tuning.',
    description:
      'Engineered to eliminate monitor glare and late-evening eye fatigue. Lumen projects a razor-sharp rectangular pool of daylight-accurate light across your desk while adapting warmth automatically to Berlin or local solar hours.',
    keyMetric: 'CRI 98+ · 2700K–6500K',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    image: BRAND_ASSETS.heroWorkspace,
    gallery: [BRAND_ASSETS.heroWorkspace, BRAND_ASSETS.deskEcosystemStudio],
    visualType: 'photo',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['CRI 98+ Optical', 'Zero-Glare', 'Auto-Dimming'],
    highlights: [
      'Asymmetric prism lens illuminates desk surface with zero screen reflection',
      'Ambient lux sensor continuously balances brightness to 500 lux studio target',
      'Machined aluminum dual-pivot hinge rated for 50,000 smooth adjustments',
      'Stepless tactile rotary dimmer integrated directly into weighted base',
    ],
    inTheBox: [
      'Lumen Circadian Smart Desk Lamp',
      '30W braided USB-C power supply',
      'Quick calibration card',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Color Rendering Index', value: 'CRI 98.4 (Ra) / R9 > 94' },
          { label: 'Color Temperature', value: '2700K Warm – 6500K Daylight' },
          { label: 'Peak Illuminance', value: '1,200 Lux at 45cm' },
          { label: 'Flicker Rating', value: 'IEEE 1789 Zero-Flicker DC' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Power Input', value: 'USB-C PD 18W' },
          { label: 'Sensors', value: 'Ambient Lux + Presence Auto-Off' },
          { label: 'Controls', value: 'Knurled Aluminum Rotary Dial' },
          { label: 'LED Lifespan', value: '50,000 Hours Rated' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Frame', value: 'Anodized Extruded Aluminum' },
          { label: 'Base', value: 'Weighted Steel Core (1.1 kg)' },
          { label: 'Weight', value: '1,420 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Glare-Free Studio & Reading Illumination',
      architecture: 'Asymmetric Prism LED Array',
      keyFeature: 'CRI 98.4 + Auto Circadian Sensor',
      batteryOrPower: '18W USB-C Mains Powered',
      connectivity: 'Tactile Rotary Base + Lux Sensor',
      chassis: 'Anodized Aluminum & Weighted Base',
      weight: '1,420 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'echo-monolith-speaker',
    sku: 'PRX-ECH-01',
    name: 'Echo Monolith Bluetooth Speaker',
    shortName: 'Echo Monolith Speaker',
    category: 'Wireless Audio',
    price: 199,
    tagline: 'Compact architectural desktop and travel speaker with 360° dispersion.',
    description:
      'Machined from bead-blasted aluminum with an acoustically transparent micro-mesh grille. Echo Monolith delivers tight studio bass and crisp conference vocals from a footprint smaller than a paperback.',
    keyMetric: '30W RMS · 24h Playback',
    rating: 4.7,
    reviewCount: 142,
    inStock: true,
    visualType: 'speaker',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['Bluetooth 5.4', 'USB-C Audio', 'IP65'],
    highlights: [
      'Dual opposing passive radiators cancel cabinet vibration on glass desks',
      '30W Class-D amplification with custom room-boundary EQ tuning',
      '24-hour battery endurance with integrated conference-grade microphone',
      'Pair two units in wireless stereo mode for wide studio imaging',
    ],
    inTheBox: ['Echo Monolith Speaker', '1.2m braided USB-C cable', 'Travel sleeve'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Output Power', value: '30W RMS Dual-Driver Class-D' },
          { label: 'Frequency Range', value: '48 Hz – 22,000 Hz' },
          { label: 'Stereo Pairing', value: 'True Wireless Stereo (2 Units)' },
          { label: 'Ingress Rating', value: 'IP65 Dust & Splash Resistant' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Battery Life', value: '24 Hours at 60% Volume' },
          { label: 'Inputs', value: 'Bluetooth 5.4 + USB-C Audio' },
          { label: 'Charging Time', value: '2.5 Hours via USB-C PD' },
          { label: 'Multipoint', value: '2 Active Sources' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Body', value: 'Bead-Blasted Aluminum Shell' },
          { label: 'Dimensions', value: '176 × 72 × 54 mm' },
          { label: 'Weight', value: '610 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Desk Acoustics & Portable Room Audio',
      architecture: 'Dual-Driver + Opposing Radiators',
      keyFeature: '30W RMS Zero-Vibration Acoustic Shell',
      batteryOrPower: '24 Hours Playback · USB-C PD',
      connectivity: 'BT 5.4 · USB-C Audio · Stereo Link',
      chassis: 'Bead-Blasted Aluminum + Acoustic Mesh',
      weight: '610 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'magdesk-charging-station',
    sku: 'PRX-MAG-30',
    name: 'MagDesk 3-in-1 Wireless Charging Station',
    shortName: 'MagDesk Charging Station',
    category: 'Smart Desk',
    price: 149,
    tagline: 'Weighted aluminum Qi2 magnetic stand for phone, earbuds, and watch.',
    description:
      'Keep your daily essentials charged and visible at an ideal 62° viewing angle without a single loose wire. MagDesk pairs certified 15W Qi2 magnetic alignment with a machined zinc-alloy counterweight base.',
    keyMetric: 'Qi2 15W · 3 Devices',
    rating: 4.8,
    reviewCount: 205,
    inStock: true,
    visualType: 'charging-station',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['MagSafe Qi2', '15W Fast Wireless', 'Weighted Base'],
    highlights: [
      'Official Qi2 15W magnetic fast charging snaps seamlessly in portrait or landscape',
      'Dedicated recessed 5W pad for Pulse Earbuds Pro plus fold-out watch puck',
      'Weighted 640g base enables clean one-handed phone removal',
      'Ambient sleep-safe micro-LED dims automatically in dark rooms',
    ],
    inTheBox: ['MagDesk 3-in-1 Station', '45W GaN power adapter', '1.8m braided USB-C cord'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Primary Pad', value: '15W Qi2 Magnetic Fast Charge' },
          { label: 'Secondary Pads', value: '5W Earbuds + 5W Watch Fast Charge' },
          { label: 'Alignment', value: 'N52 Neodymium Magnetic Ring' },
          { label: 'Thermal Control', value: 'Active NTC Coil Monitoring' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Power Input', value: 'USB-C PD 36W Minimum (45W Included)' },
          { label: 'Foreign Object Detection', value: 'Instant Coil Cutoff' },
          { label: 'Orientation', value: '360° Portrait / StandBy Landscape' },
          { label: 'Cable Included', value: '1.8m Braided USB-C' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Chassis', value: 'Anodized Aluminum & Soft-Touch Silicone' },
          { label: 'Weight', value: '640 g' },
          { label: 'Footprint', value: '112 × 112 × 148 mm' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'All-in-One Magnetic Desk Charging',
      architecture: 'Tri-Coil Qi2 Magnetic Stand',
      keyFeature: 'One-Handed Lift Weighted Base',
      batteryOrPower: '25W Combined Wireless Output',
      connectivity: 'Qi2 · Magnetic Watch · Earbud Pad',
      chassis: 'Anodized Aluminum & Zinc Core',
      weight: '640 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'volt-100w-adapter',
    sku: 'PRX-VLT-100',
    name: 'Volt 100W GaN Charging Adapter',
    shortName: 'Volt 100W Adapter',
    category: 'Charging Equipment',
    price: 89,
    tagline: 'Pocket-sized 3-port 100W GaN wall charger with folding prongs.',
    description:
      '42% smaller than standard laptop bricks while delivering full 100W USB-C Power Delivery. Built with dual USB-C ports and one legacy USB-A port so one compact adapter powers your entire carry.',
    keyMetric: '100W GaN · 3 Ports',
    rating: 4.8,
    reviewCount: 318,
    inStock: true,
    visualType: 'adapter-100w',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['100W PD 3.0', 'GaN FastCharge', 'Foldable Plug'],
    highlights: [
      'Full 100W single-port delivery for MacBook Pro, ThinkPad, and Dell XPS',
      'Smart dynamic split (65W + 35W) charges laptop and smartphone simultaneously',
      'Flush-folding prongs slip smoothly into slim tech pouches without scratching gear',
      'Real-time thermal polling checks temperatures 100 times per second',
    ],
    inTheBox: ['Volt 100W GaN Adapter', 'Interchangeable EU/UK slide-on plug heads'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Max Output', value: '100W USB-C PD 3.0 / PPS' },
          { label: 'Ports', value: '2 × USB-C + 1 × USB-A (18W)' },
          { label: 'Technology', value: 'GaN V High-Frequency Switching' },
          { label: 'Size', value: '68 × 55 × 31 mm' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Dual Port Split', value: '65W + 35W Intelligent Allocation' },
          { label: 'Global Input', value: '100–240V AC Universal' },
          { label: 'Certifications', value: 'CE · UL · FCC · RoHS' },
          { label: 'Standby Draw', value: '< 0.08W Eco Idle' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Shell', value: 'Flame-Retardant Matte Polycarbonate + Aluminum Ring' },
          { label: 'Weight', value: '192 g' },
          { label: 'Plug Type', value: 'Folding US + Snap-On EU/UK' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Daily Ultrabook & Phone Wall Charging',
      architecture: 'Compact 3-Port GaN Brick',
      keyFeature: '65W + 35W Dual-Device Split',
      batteryOrPower: '100W Max Continuous',
      connectivity: '2 × USB-C + 1 × USB-A',
      chassis: 'Matte Thermal Composite + Alloy Ring',
      weight: '192 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'volt-65w-adapter',
    sku: 'PRX-VLT-65',
    name: 'Volt 65W Ultra-Slim GaN Adapter',
    shortName: 'Volt 65W Adapter',
    category: 'Charging Equipment',
    price: 59,
    tagline: 'Featherweight 65W dual USB-C wall adapter built for minimalist carry.',
    description:
      'Engineered to vanish into a jacket pocket or sling bag. Volt 65W delivers dependable power for ultrabooks, tablets, and phones with cool-running GaN efficiency.',
    keyMetric: '65W GaN · 115g',
    rating: 4.8,
    reviewCount: 244,
    inStock: true,
    visualType: 'adapter-65w',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['65W PD 3.0', 'GaN FastCharge', 'Ultra-Compact'],
    highlights: [
      '65W full-speed charging for 13"–14" laptops and tablets',
      'Dual USB-C ports auto-balance to 45W + 20W when both are active',
      'Matte textured grip prevents slipping from loose airplane or hotel outlets',
      'Weighs just 115 grams — half the weight of OEM laptop chargers',
    ],
    inTheBox: ['Volt 65W GaN Adapter', 'Quick start documentation'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Max Output', value: '65W USB-C PD 3.0 / PPS' },
          { label: 'Ports', value: '2 × USB-C' },
          { label: 'Dual Port Split', value: '45W + 20W' },
          { label: 'Dimensions', value: '52 × 42 × 29 mm' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Input Range', value: '100–240V Universal' },
          { label: 'Ripple Control', value: 'Low-Noise Audio-Safe Power Rail' },
          { label: 'Safety', value: 'Multi-Stage Overcurrent Protection' },
          { label: 'Efficiency', value: '93.2% Peak' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Finish', value: 'Scratch-Resistant Matte Obsidian' },
          { label: 'Weight', value: '115 g' },
          { label: 'Prongs', value: 'Flush-Folding Precision Prongs' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Ultralight Everyday Carry Charger',
      architecture: 'Mini Dual-Port GaN Brick',
      keyFeature: '115g Pocket Footprint',
      batteryOrPower: '65W Max Continuous',
      connectivity: '2 × USB-C PD 3.0',
      chassis: 'Matte Thermal Composite',
      weight: '115 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'titanium-usbc-cable',
    sku: 'PRX-CBL-240',
    name: 'Titanium Braided USB-C Cable (240W)',
    shortName: 'Titanium USB-C Cable',
    category: 'Charging Equipment',
    price: 39,
    tagline: '240W EPR power and 40Gbps USB4 data in a tangle-free aramid weave.',
    description:
      'One cable engineered to replace every flimsy cord on your desk. Supports 240W Extended Power Range charging, 8K display output, and 40Gbps transfers inside CNC-anodized titanium strain collars.',
    keyMetric: '240W EPR · 40Gbps USB4',
    rating: 4.9,
    reviewCount: 410,
    inStock: true,
    visualType: 'cable',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['240W EPR', '40Gbps USB4', '8K Display'],
    highlights: [
      'Full USB4 40Gbps bandwidth drives dual 4K or single 8K 60Hz monitors',
      'Certified E-Marker chip regulates 240W Extended Power Range safely',
      'Aramid-reinforced liquid-silicone braid tested to 45,000 bend cycles',
      'Includes magnetic leather cable tie for clean travel coiling',
    ],
    inTheBox: ['2.0m Titanium Braided USB-C Cable', 'Magnetic cable organizer strap'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Power Delivery', value: '240W (48V / 5A) USB PD 3.1 EPR' },
          { label: 'Data Rate', value: '40 Gbps USB4 / Thunderbolt 4 Compatible' },
          { label: 'Video Support', value: 'Up to 8K @ 60Hz DisplayPort Alt' },
          { label: 'Length', value: '2.0 Meters' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Connectors', value: 'USB-C to USB-C (Gold-Plated Pins)' },
          { label: 'Smart Chip', value: 'Dual-Redundant E-Marker IC' },
          { label: 'Shielding', value: 'Triple-Layer EMI Braided Foil' },
          { label: 'Bend Durability', value: '45,000+ Cycles Tested' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Connector Collar', value: 'CNC Anodized Titanium' },
          { label: 'Jacket', value: 'Aramid Fiber + Soft Matte Weave' },
          { label: 'Weight', value: '68 g' },
          { label: 'Warranty', value: '5-Year Replacement' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Universal 240W Power + 40Gbps Data',
      architecture: 'USB4 Coaxial Aramid Loom',
      keyFeature: '45,000-Bend Titanium Strain Relief',
      batteryOrPower: '240W EPR Pass-Through',
      connectivity: 'USB4 / Thunderbolt 4 / 8K Video',
      chassis: 'CNC Titanium Collars + Aramid Braid',
      weight: '68 g',
      warranty: '5-Year Replacement',
    },
  },
  {
    id: 'magpower-20k-bank',
    sku: 'PRX-PBK-20K',
    name: 'MagPower 20K Portable Power Bank',
    shortName: 'MagPower 20K Bank',
    category: 'Portable Electronics',
    price: 119,
    tagline: 'Airline-compliant 20,000mAh 100W laptop power bank with Qi2 top pad.',
    description:
      'Work from trains, lounges, and outdoor cafes without hunting for wall sockets. MagPower 20K delivers a full 100W USB-C recharge for laptops alongside a magnetic Qi2 wireless top surface and crisp OLED runtime gauge.',
    keyMetric: '20,000mAh · 100W PD',
    highlightLabel: 'Airline Safe',
    rating: 4.9,
    reviewCount: 274,
    inStock: true,
    visualType: 'power-bank',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['100W Bi-Directional', 'MagSafe Qi2', '74Wh Airline Safe'],
    highlights: [
      '74Wh TSA/EASA airline-compliant high-density silicon-anode battery pack',
      '100W bi-directional USB-C recharges the power bank itself in 72 minutes',
      'Integrated 15W Qi2 magnetic wireless surface charges phone while laptop charges via cable',
      'High-contrast OLED display shows live watt-in/watt-out and remaining minutes',
    ],
    inTheBox: ['MagPower 20K Power Bank', '0.6m 100W braided USB-C cable', 'Protective sleeve'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Capacity', value: '20,000 mAh / 74 Wh (Carry-On Safe)' },
          { label: 'Max Wired Output', value: '100W USB-C PD 3.0' },
          { label: 'Wireless Output', value: '15W Qi2 Magnetic Pad' },
          { label: 'Self-Recharge Time', value: '72 Minutes at 100W Input' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Ports', value: '2 × USB-C (100W / 45W) + Qi2 Top' },
          { label: 'Pass-Through Mode', value: 'Supported with Thermal Guard' },
          { label: 'Low-Current Mode', value: 'Auto-Detect for Earbuds & Watches' },
          { label: 'Cycle Lifespan', value: '1,000 Cycles @ >80% Health' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Enclosure', value: 'Anodized Aluminum Shell + Soft-Touch Top' },
          { label: 'Dimensions', value: '148 × 74 × 24 mm' },
          { label: 'Weight', value: '395 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Off-Grid Laptop & Phone Endurance',
      architecture: '74Wh Silicon-Anode + Qi2',
      keyFeature: '100W In/Out + OLED Runtime Gauge',
      batteryOrPower: '20,000 mAh / 100W Max',
      connectivity: '2 × USB-C + Qi2 Magnetic',
      chassis: 'Anodized Aluminum Unibody',
      weight: '395 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'nomad-travel-kit',
    sku: 'PRX-NMD-KIT',
    name: 'Nomad Global Travel Charging Kit',
    shortName: 'Nomad Travel Kit',
    category: 'Portable Electronics',
    price: 159,
    tagline: 'Weatherproof hard-shell pouch housing 100W GaN, cables, and global plugs.',
    description:
      'Everything a transatlantic professional needs in one structured organizer. Combines our Volt 100W GaN charger, snap-on EU/UK/US/AU adapters, two braided USB-C cables, and a SIM/SD card vault inside a ballistic travel case.',
    keyMetric: '150+ Countries · 100W',
    rating: 4.9,
    reviewCount: 158,
    inStock: true,
    visualType: 'travel-kit',
    finishes: [FINISH_MIDNIGHT, FINISH_OBSIDIAN],
    protocolTags: ['Global Plugs', '100W GaN Included', 'Ballistic Case'],
    highlights: [
      'Includes Volt 100W GaN brick with locking EU, US, UK, and AU plug adapters',
      'Dual braided cables (2m 240W + 0.5m 100W) with dedicated elastic routing',
      'Crush-resistant weather-sealed ballistic shell with YKK AquaGuard zipper',
      'Hidden magnetic tray holds 2 SD cards, 2 microSD cards, and a SIM tool',
    ],
    inTheBox: [
      'Ballistic Hard-Shell Travel Organizer',
      'Volt 100W GaN Adapter + 4 Regional Plugs',
      '2.0m 240W USB-C Cable + 0.5m 100W USB-C Cable',
      'Integrated SD/SIM precision tray',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Included Power', value: '100W 3-Port GaN Charger' },
          { label: 'Regional Coverage', value: 'US / EU / UK / AU (150+ Countries)' },
          { label: 'Included Cables', value: '2.0m 240W + 0.5m 100W Braided' },
          { label: 'Case Rating', value: 'Water-Resistant Ballistic Nylon' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Voltage Support', value: '100–240V Worldwide' },
          { label: 'Total Ports', value: '2 × USB-C + 1 × USB-A' },
          { label: 'Storage', value: 'SD / microSD / SIM Pin Vault' },
          { label: 'Zipper', value: 'YKK AquaGuard Matte Sealed' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Outer Shell', value: '1680D Ballistic Nylon + EVA Core' },
          { label: 'Dimensions', value: '195 × 115 × 58 mm' },
          { label: 'Total Kit Weight', value: '460 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'All-in-One International Travel Power',
      architecture: 'Curated 100W GaN + Global Kit',
      keyFeature: '150+ Countries + Weatherproof Case',
      batteryOrPower: '100W GaN + Dual Braided Cables',
      connectivity: 'US / EU / UK / AU Plug System',
      chassis: '1680D Ballistic EVA Shell',
      weight: '460 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'omnihub-usbc-dock',
    sku: 'PRX-OMN-12',
    name: 'OmniHub 12-in-1 USB-C Thunderbolt Hub',
    shortName: 'OmniHub 12-in-1 Dock',
    category: 'Portable Electronics',
    price: 249,
    tagline: 'Single-cable Thunderbolt 4 docking monolith with dual 4K 60Hz output.',
    description:
      'Plug one braided cable into your laptop to drive dual 4K reference monitors, 2.5Gb Ethernet, UHS-II SD cards, and 96W host charging simultaneously inside a finned passive-cooled aluminum chassis.',
    keyMetric: 'Thunderbolt 4 · Dual 4K',
    highlightLabel: 'Pro Favorite',
    rating: 4.9,
    reviewCount: 183,
    inStock: true,
    visualType: 'usbc-hub',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['Thunderbolt 4', '96W Host Charge', '2.5GbE'],
    highlights: [
      '12 precision-spaced ports including Dual HDMI 2.1 / DisplayPort & 2.5Gb Ethernet',
      '96W sustained host power delivery keeps laptops topped up under heavy load',
      'UHS-II SD 4.0 and microSD readers transfer 4K RAW media at 312 MB/s',
      'Zero-fan finned aluminum radiator stays completely silent in recording studios',
    ],
    inTheBox: ['OmniHub 12-in-1 Dock', '0.8m Certified Thunderbolt 4 Cable', '130W Power Brick'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Host Interface', value: 'Thunderbolt 4 / USB4 (40 Gbps)' },
          { label: 'Display Output', value: 'Dual 4K @ 60Hz or Single 8K @ 30Hz' },
          { label: 'Host Charging', value: '96W Sustained PD' },
          { label: 'Networking', value: '2.5 Gigabit Ethernet (RJ45)' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'USB Ports', value: '3 × USB-C 10Gbps + 3 × USB-A 10Gbps' },
          { label: 'Card Readers', value: 'SD 4.0 UHS-II + microSD 4.0' },
          { label: 'Audio', value: '3.5mm 24-bit/96kHz Combo Jack' },
          { label: 'OS Support', value: 'macOS, Windows 11, Linux' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Enclosure', value: 'Extruded Finned Aluminum Block' },
          { label: 'Dimensions', value: '185 × 78 × 32 mm' },
          { label: 'Weight', value: '420 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Single-Cable Workstation Expansion',
      architecture: '12-Port Thunderbolt 4 Controller',
      keyFeature: 'Dual 4K 60Hz + 2.5GbE + Silent Cooling',
      batteryOrPower: '96W Sustained Host Charging',
      connectivity: 'TB4 · Dual Video · 2.5GbE · UHS-II',
      chassis: 'Finned Anodized Aluminum',
      weight: '420 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'glide-travel-adapter',
    sku: 'PRX-GLD-TRV',
    name: 'Glide Compact Universal Travel Adapter',
    shortName: 'Glide Travel Adapter',
    category: 'Charging Equipment',
    price: 69,
    tagline: 'One-hand sliding global socket adapter with built-in 65W GaN USB-C.',
    description:
      'Precision mechanical sliders deploy US, EU, UK, and AU prongs cleanly without loose pieces. Powers both an AC pass-through appliance and four USB devices up to 65W total.',
    keyMetric: '65W GaN · 4 Slide Plugs',
    rating: 4.7,
    reviewCount: 190,
    inStock: true,
    visualType: 'travel-adapter',
    finishes: [FINISH_MIDNIGHT, FINISH_OBSIDIAN],
    protocolTags: ['Global Sliders', '65W GaN', 'Auto-Reset Fuse'],
    highlights: [
      'Smooth lock-in sliding plugs cover Europe, North America, UK, and Asia-Pacific',
      'Built-in 65W GaN USB-C port charges ultrabooks without an extra brick',
      'Auto-resetting 10A thermal fuse eliminates hunting for spare glass fuses abroad',
      'Child-safe shuttered universal AC socket rated up to 2500W',
    ],
    inTheBox: ['Glide Compact Travel Adapter', 'Ripstop travel pouch'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'USB-C Max Output', value: '65W PD 3.0' },
          { label: 'USB Ports', value: '3 × USB-C + 1 × USB-A' },
          { label: 'AC Pass-Through', value: 'Up to 2500W (250V / 10A)' },
          { label: 'Plug Sliders', value: 'Type A / C / G / I Integrated' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Fuse Type', value: 'Auto-Resetting 10A Thermal Breaker' },
          { label: 'Safety Shutters', value: 'Integrated Child-Proof Shield' },
          { label: 'Dimensions', value: '74 × 54 × 52 mm' },
          { label: 'Input', value: '100–250V AC' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Body', value: 'V0 Flame-Retardant Matte Polycarbonate' },
          { label: 'Weight', value: '185 g' },
          { label: 'Finish', value: 'Fingerprint-Resistant Midnight' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Compact Single-Piece International Plug',
      architecture: '4-Region Slider + 65W GaN',
      keyFeature: 'Auto-Resetting 10A Thermal Fuse',
      batteryOrPower: '65W USB-C + 2500W AC Pass-Through',
      connectivity: '3 × USB-C + 1 × USB-A + AC',
      chassis: 'V0 Matte Thermal Composite',
      weight: '185 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'tactile-key-pro',
    sku: 'PRX-KEY-75',
    name: 'Tactile Key Pro Wireless Keyboard',
    shortName: 'Tactile Key Pro',
    category: 'Productivity Gadgets',
    price: 179,
    tagline: 'Low-profile CNC aluminum 75% mechanical keyboard with quiet switches.',
    description:
      'Engineered for all-day writing and coding velocity with acoustic gasket dampening that delivers crisp tactile feedback without disturbing open offices or video calls.',
    keyMetric: '75% CNC Alloy · 180h Battery',
    highlightLabel: 'Editor Pick',
    rating: 4.9,
    reviewCount: 221,
    inStock: true,
    visualType: 'keyboard',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['Bluetooth 5.4', '2.4GHz Low-Latency', 'Hot-Swap'],
    highlights: [
      'Gasket-mounted CNC aluminum frame with Poron acoustic foam dampening',
      'Custom silent tactile low-profile switches rated for 70 million keystrokes',
      'Instant switching across 3 Bluetooth hosts, 2.4GHz dongle, and wired USB-C',
      'Knurled anodized aluminum volume & timeline rotary knob in top-right corner',
    ],
    inTheBox: [
      'Tactile Key Pro 75% Keyboard',
      'macOS & Windows extra keycaps + keycap puller',
      '2.4GHz USB-C receiver + 1.5m braided cable',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Layout', value: '75% Compact (84 Keys + Rotary Knob)' },
          { label: 'Switches', value: 'Praxoriq Silent Tactile Low-Profile (45g)' },
          { label: 'Backlight', value: 'Pure White Adaptive 5-Level LED' },
          { label: 'Polling Rate', value: '1,000 Hz (2.4GHz & Wired)' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Battery Life', value: '180 Hours (Backlight Off) / 40h (On)' },
          { label: 'Connectivity', value: '3× Bluetooth 5.4 + 2.4GHz + USB-C' },
          { label: 'Keymap Config', value: 'Web-Based QMK/VIA Compatible' },
          { label: 'OS Switch', value: 'Physical macOS / Windows Toggle' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Chassis', value: 'CNC Machined 6063 Aluminum' },
          { label: 'Keycaps', value: 'Double-Shot Matte PBT' },
          { label: 'Weight', value: '690 g' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'All-Day Writing, Code & Studio Shortcuts',
      architecture: '75% Gasket-Mounted Low-Profile',
      keyFeature: 'Silent Tactile Switches + Rotary Dial',
      batteryOrPower: '180 Hours Endurance · USB-C',
      connectivity: '3× BT 5.4 + 2.4GHz + Wired',
      chassis: 'CNC 6063 Aluminum + PBT Keycaps',
      weight: '690 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'glide-ergo-mouse',
    sku: 'PRX-MSE-01',
    name: 'Glide Precision Wireless Mouse',
    shortName: 'Glide Wireless Mouse',
    category: 'Productivity Gadgets',
    price: 99,
    tagline: 'Sculpted dark-glass tracking mouse with electromagnetic scroll wheel.',
    description:
      'Designed around natural wrist pronation for 10-hour design and spreadsheet sessions. Features a machined aluminum electromagnetic scroll wheel that shifts effortlessly from precision ratchet steps to free-spin glide.',
    keyMetric: '8,000 DPI Glass · 90 Days',
    rating: 4.8,
    reviewCount: 198,
    inStock: true,
    visualType: 'mouse',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['Glass Sensor', 'MagScroll Wheel', 'Quiet Clicks'],
    highlights: [
      '8,000 DPI optical sensor tracks accurately on clear glass conference tables',
      'Electromagnetic anodized scroll wheel switches between precision detent and hyper-scroll',
      'Dedicated horizontal aluminum thumb wheel for timelines and wide spreadsheets',
      'Ultra-quiet micro-switches reduce click noise by 85%',
    ],
    inTheBox: ['Glide Precision Mouse', 'USB-C 2.4GHz Nano Receiver', '1.2m braided USB-C cable'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Sensor', value: '8,000 DPI Dark-Glass Optical' },
          { label: 'Primary Wheel', value: 'Electromagnetic Dual-Mode Aluminum' },
          { label: 'Thumb Wheel', value: 'Knurled Horizontal Scroll' },
          { label: 'Buttons', value: '7 Programmable Quiet-Switch Controls' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Battery Life', value: 'Up to 90 Days per Charge' },
          { label: 'Quick Charge', value: '3 min = 1 Full Workday' },
          { label: 'Wireless', value: '3× Bluetooth 5.4 + 2.4GHz Dongle' },
          { label: 'Glide Feet', value: '100% Virgin PTFE Skates' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Shell', value: 'Soft-Touch Matte Composite + Alloy Wheels' },
          { label: 'Weight', value: '108 g' },
          { label: 'Dimensions', value: '122 × 78 × 46 mm' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Precision Navigation & Timeline Control',
      architecture: 'Ergonomic 7-Button Glass Optical',
      keyFeature: 'Electromagnetic Scroll + Thumb Wheel',
      batteryOrPower: '90-Day Battery · 3m Quick Charge',
      connectivity: '3× BT 5.4 + 2.4GHz USB-C',
      chassis: 'Matte Composite + Aluminum Wheels',
      weight: '108 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'horizon-15-monitor',
    sku: 'PRX-MON-15',
    name: 'Horizon 15.6" 4K Portable Monitor',
    shortName: 'Horizon 15" Monitor',
    category: 'Smart Desk',
    price: 349,
    tagline: 'Ultra-thin 5.8mm 4K OLED travel display powered by a single USB-C cable.',
    description:
      'Carry a color-calibrated dual-screen studio in your backpack. Horizon 15.6" combines a 100% DCI-P3 anti-glare OLED panel with an integrated CNC aluminum kickstand that folds completely flat.',
    keyMetric: '4K OLED · 100% DCI-P3',
    highlightLabel: 'Nomad Flagship',
    rating: 4.9,
    reviewCount: 134,
    inStock: true,
    visualType: 'portable-monitor',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['4K OLED', 'Single USB-C', '100% DCI-P3'],
    highlights: [
      '3840 × 2160 4K OLED display with 100% DCI-P3 color gamut and Delta E < 1.5',
      'Single USB-C cable delivers video and power directly from your laptop',
      'CNC-milled 180° friction kickstand supports both landscape and vertical coding orientation',
      '5.8mm ultra-thin anodized aluminum enclosure weighs just 710 grams',
    ],
    inTheBox: [
      'Horizon 15.6" 4K Portable Monitor',
      'Magnetic folio protective sleeve',
      '1.2m USB-C Display Cable + Mini-HDMI Cable',
    ],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Panel Type', value: '15.6" 4K UHD OLED (3840 × 2160)' },
          { label: 'Color Accuracy', value: '100% DCI-P3 · Factory Delta E < 1.5' },
          { label: 'Brightness / Contrast', value: '450 nits / 100,000:1' },
          { label: 'Surface', value: 'Micro-Etched Anti-Glare Glass' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Inputs', value: '2 × Full-Feature USB-C + 1 × Mini-HDMI' },
          { label: 'Power Pass-Through', value: 'Up to 65W PD Pass-Through' },
          { label: 'Speakers', value: 'Dual 1.5W Integrated Reference Speakers' },
          { label: 'Orientation', value: 'Landscape & Vertical Auto-Rotate' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Enclosure', value: '5.8mm CNC Anodized Aluminum' },
          { label: 'Kickstand', value: 'Integrated Continuous-Hinge Alloy Stand' },
          { label: 'Weight', value: '710 g' },
          { label: 'Warranty', value: '3-Year Zero-Dead-Pixel Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Mobile Dual-Screen Studio & Editing',
      architecture: '15.6" 4K OLED Single-Cable Display',
      keyFeature: '100% DCI-P3 + Built-In Alloy Kickstand',
      batteryOrPower: 'USB-C Bus Powered + 65W Pass-Through',
      connectivity: '2 × USB-C Video + Mini-HDMI',
      chassis: '5.8mm CNC Anodized Aluminum',
      weight: '710 g',
      warranty: '3-Year Shield',
    },
  },
  {
    id: 'clarity-4k-webcam',
    sku: 'PRX-CAM-4K',
    name: 'Clarity 4K Studio Webcam',
    shortName: 'Clarity 4K Webcam',
    category: 'Smart Desk',
    price: 139,
    tagline: 'Large-sensor 4K HDR glass optics with magnetic privacy shutter.',
    description:
      'Present with studio composure in every remote meeting. Clarity uses a large 1/1.8-inch Sony STARVIS sensor and a 6-element coated glass lens that stays sharp and natural even in dim evening offices.',
    keyMetric: '4K 30fps · 1/1.8" Sensor',
    rating: 4.8,
    reviewCount: 162,
    inStock: false,
    visualType: 'webcam',
    finishes: [FINISH_MIDNIGHT, FINISH_TITANIUM],
    protocolTags: ['4K HDR Glass', 'Privacy Shutter', 'Dual Stereo Mic'],
    highlights: [
      'Large 1/1.8" low-light CMOS sensor delivers clean skin tones without ring lights',
      'Machined aluminum magnetic privacy cover clicks securely over the lens',
      'Weighted micro-hinge monitor clamp plus standard 1/4-inch tripod thread',
      'Plug-and-play UVC compatibility across Zoom, Meet, Teams, macOS, and Windows',
    ],
    inTheBox: ['Clarity 4K Webcam', 'Magnetic Aluminum Privacy Cap', '1.8m USB-C to USB-C Cable'],
    specs: [
      {
        category: 'Core Performance',
        rows: [
          { label: 'Resolution', value: '4K @ 30fps / 1080p @ 60fps HDR' },
          { label: 'Sensor', value: '1/1.8" Low-Light Stacked CMOS' },
          { label: 'Lens', value: '6-Element Coated Glass f/1.8 (78° FoV)' },
          { label: 'Autofocus', value: 'Time-of-Flight Instant Lock' },
        ],
      },
      {
        category: 'Power & Connectivity',
        rows: [
          { label: 'Microphones', value: 'Dual Noise-Canceling Stereo Mics' },
          { label: 'Connection', value: 'Detachable USB-C (USB 3.0)' },
          { label: 'Privacy', value: 'Physical Magnetic Lens Cap' },
          { label: 'Mounting', value: 'Monitor Clamp + 1/4" Thread' },
        ],
      },
      {
        category: 'Materials & Build',
        rows: [
          { label: 'Housing', value: 'CNC Anodized Aluminum Cylinder' },
          { label: 'Weight', value: '126 g' },
          { label: 'Dimensions', value: '72 × 38 × 38 mm' },
          { label: 'Warranty', value: '3-Year Shield' },
        ],
      },
    ],
    comparisonSpecs: {
      primaryUse: 'Executive Video Calls & Studio Streaming',
      architecture: '1/1.8" CMOS + 6-Element Glass Lens',
      keyFeature: 'Low-Light HDR + Magnetic Privacy Cap',
      batteryOrPower: 'USB-C Bus Powered',
      connectivity: 'Detachable USB-C UVC Plug & Play',
      chassis: 'CNC Anodized Aluminum',
      weight: '126 g',
      warranty: '3-Year Shield',
    },
  },
];

export const REMOTE_WORK_BUNDLE: BundleDeal = {
  id: 'remote-work-kit',
  name: 'The Berlin Remote Work Kit',
  subtitle: 'Complete 4-piece productivity architecture',
  description:
    'Everything required to transform a home desk, studio, or hotel room into a calm, high-output workstation: SoundStage One headphones, Aero Laptop Stand, Apex 140W GaN Hub, and Titanium 240W Cable.',
  productIds: ['soundstage-one', 'aero-laptop-stand', 'apex-140w-gan-hub', 'titanium-usbc-cable'],
  bundlePrice: 689,
  regularPrice: 786,
  image: BRAND_ASSETS.heroWorkspace,
};

export const EXECUTIVE_AUDIO_BUNDLE: BundleDeal = {
  id: 'executive-audio-power-bundle',
  name: 'SoundStage One + Apex 140W Power Bundle',
  subtitle: 'Acoustic focus meets desktop power',
  description:
    'Pair our flagship -48dB ANC headphones with the 4-port 140W GaN desktop hub for uninterrupted focus and zero desk clutter.',
  productIds: ['soundstage-one', 'apex-140w-gan-hub'],
  bundlePrice: 568,
  regularPrice: 618,
  image: BRAND_ASSETS.ganHubStudio,
};

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

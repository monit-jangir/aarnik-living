export interface CraftsmanshipStep {
  id: number;
  stage: string;
  title: string;
  subtitle: string;
  description: string;
  telemetry: {
    label: string;
    value: string;
    coords?: { lat: string; lon: string };
  };
  metrics: {
    label: string;
    value: string;
    status?: 'normal' | 'alert' | 'success';
  }[];
}

export const craftsmanshipSteps: CraftsmanshipStep[] = [
  {
    id: 0,
    stage: "SOURCING",
    title: "Government-Managed Arid Forests",
    subtitle: "01 / Responsible Forestry",
    description: "We source our timber exclusively from government-regulated arid forests in Rajasthan and Punjab. The harsh, dry climate of the Canyon region slows tree growth, producing dense, compact grains with rich golden-brown swirls and natural resistance to decay.",
    telemetry: {
      label: "FOREST COORDINATES",
      value: "Sikar Sourcing Yard",
      coords: { lat: "26.2389° N", lon: "73.0243° E" }
    },
    metrics: [
      { label: "SPECIES", value: "Dalbergia sissoo (Sheesham)" },
      { label: "TIMBER DENSITY", value: "780 - 830 kg/m³", status: "success" },
      { label: "GRAIN STRUCTURE", value: "Tightly Interlocking" },
      { label: "INITIAL MOISTURE", value: "32.4% (Raw)", status: "alert" }
    ]
  },
  {
    id: 1,
    stage: "SEASONING",
    title: "45-Day Chamber Seasoning",
    subtitle: "02 / Moisture Equilibration",
    description: "To prevent post-purchase warping, twisting, or splitting, raw timber is seasoned for 45 days in digital kilns. We slowly reduce moisture levels to achieve the perfect equilibrium (8-12%) matching urban Indian micro-climates.",
    telemetry: {
      label: "CHAMBER STATUS",
      value: "Dry Kiln Unit-04 (Sikar)",
      coords: { lat: "26.2415° N", lon: "73.0188° E" }
    },
    metrics: [
      { label: "DRYING KILN TEMP", value: "42.6° C" },
      { label: "AMBIENT HUMIDITY", value: "18.0%" },
      { label: "TARGET MOISTURE", value: "8.0% - 12.0%" },
      { label: "CURRENT MOISTURE", value: "10.2% (Stabilized)", status: "success" }
    ]
  },
  {
    id: 2,
    stage: "SCANNING",
    title: "Digital Core Scanning",
    subtitle: "03 / Structural Integrity",
    description: "Every single seasoned plank undergoes a telemetry scan to inspect the interior wood structure. We locate internal cracks, moisture nodes, and air cavities that are invisible to the naked eye, discarding weak timbers before shaping.",
    telemetry: {
      label: "SCANNER FREQUENCY",
      value: "5.2 GHz Ultrasonic Array",
      coords: { lat: "26.2431° N", lon: "73.0201° E" }
    },
    metrics: [
      { label: "INTERNAL CAVITIES", value: "0% Detected", status: "success" },
      { label: "FIBER ALIGNMENT", value: "98.7% Linear" },
      { label: "SCAN ACCURACY", value: "±0.1 mm" },
      { label: "STRESS SCORE", value: "A+ Pass", status: "success" }
    ]
  },
  {
    id: 3,
    stage: "JOINERY",
    title: "Artisan Wood-on-Wood Joinery",
    subtitle: "04 / Generational Strength",
    description: "We bypass standard metal screws, staples, and cheap glue that expand and loosen over time. Instead, our master Sikar artisans assemble structural frames using classical Mortise & Tenon joinery, allowing the wood to breathe naturally with the seasons.",
    telemetry: {
      label: "JOINERY SPECIFICATION",
      value: "Hand-Cut Mortise & Tenon",
      coords: { lat: "26.2392° N", lon: "73.0255° E" }
    },
    metrics: [
      { label: "JOINT TOLERANCE", value: "< 0.05 mm", status: "success" },
      { label: "HARDWARE ELEMENTS", value: "0% Screws / 100% Wood" },
      { label: "LOAD CAPACITY", value: "480 kg (Tested)", status: "success" },
      { label: "WARRANTY PERIOD", value: "10-Year Structural", status: "success" }
    ]
  }
];

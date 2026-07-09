export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  room: string;
  price: number;
  originalPrice?: number;
  description: string;
  shortDescription: string;
  material: string;
  wood: string;
  finish: string;
  dimensions: {
    width: number;
    depth: number;
    height: number;
    unit: string;
  };
  weight: number;
  seatingCapacity?: number;
  storage?: boolean;
  images: string[];
  features: string[];
  customizable: boolean;
  customizationOptions?: {
    materials: string[];
    finishes: string[];
    fabrics?: string[];
    sizes?: string[];
  };
  emiStarting?: number;
  deliveryTime: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Soma 3-Seater Sofa',
    slug: 'soma-3-seater-sofa',
    category: 'sofas',
    subcategory: '3-Seater Sofas',
    room: 'Living Room',
    price: 45990,
    originalPrice: 54990,
    shortDescription: 'Elegant solid Sheesham wood sofa upholstered in premium cream linen fabric.',
    description: 'The Soma 3-Seater Sofa is a masterclass in classic-meets-contemporary seating. Handcrafted from sustainably sourced solid Sheesham wood and finished in a rich, warm walnut tone, it features a sturdy structural frame built to last for generations. The upholstery is made from premium, high-density foam wrapped in breathable cream linen fabric that is stain-repellent and soft to the touch.',
    material: 'Solid Sheesham Wood & Linen Fabric',
    wood: 'Sheesham Wood',
    finish: 'Walnut Finish',
    dimensions: { width: 198, depth: 86, height: 81, unit: 'cm' },
    weight: 48,
    seatingCapacity: 3,
    images: ['/images/product-sofa.png'],
    features: [
      'Crafted from 100% solid Sheesham wood for outstanding durability',
      'Upholstered in stain-repellent premium linen fabric',
      'High-resilience 40-density foam cushioning for luxurious comfort',
      'Hand-applied multi-stage walnut wood polish',
      'Reinforced mortise-and-tenon joints'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Sheesham Wood', 'Teak Wood'],
      finishes: ['Walnut Finish', 'Honey Finish', 'Natural Finish'],
      fabrics: ['Cream Linen', 'Royal Velvet Sage', 'Charcoal Cotton', 'Slate Grey Chenille'],
      sizes: ['3-Seater (198cm)', '4-Seater (240cm)', '2-Seater (150cm)']
    },
    emiStarting: 2200,
    deliveryTime: '3-4 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.8,
    reviewCount: 34,
    badge: 'Signature',
    inStock: true
  },
  {
    id: 'p2',
    name: 'Boreal L-Shape Sectional Sofa',
    slug: 'boreal-l-shape-sofa',
    category: 'sofas',
    subcategory: 'L-Shape / Sectional Sofas',
    room: 'Living Room',
    price: 78990,
    originalPrice: 92990,
    shortDescription: 'Expansive premium sectional sofa with right or left side lounge orientation in beige cotton.',
    description: 'The Boreal L-Shape Sectional is designed for spacious family gatherings and lounging. Structured from solid Teak wood frame, this premium sectional features clean profiles, deep seats, and exceptional support. Upholstered in a heavy-duty, weave-textured cotton blend in neutral beige, it coordinates seamlessly with any high-end modern living room setup.',
    material: 'Solid Teak Wood & Cotton Weave Fabric',
    wood: 'Teak Wood',
    finish: 'Teak Natural Finish',
    dimensions: { width: 240, depth: 160, height: 84, unit: 'cm' },
    weight: 75,
    seatingCapacity: 5,
    images: ['/images/product-sofa.png'],
    features: [
      'Sturdy framework in solid Teak wood for ultimate strength',
      'Reversible or fixed chaise configuration available',
      'Breathable beige cotton-weave upholstery suitable for hot climates',
      'Comfort-first multi-layered pocket spring and foam support',
      'Solid wood tapered legs'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Teak Wood', 'Sheesham Wood'],
      finishes: ['Teak Natural Finish', 'Walnut Finish', 'Honey Finish'],
      fabrics: ['Beige Cotton', 'Cream Linen', 'Olive Green Velvet', 'Warm Grey Tweed'],
      sizes: ['Standard 5-Seater', 'Large 6-Seater']
    },
    emiStarting: 3750,
    deliveryTime: '4 weeks',
    warranty: '10-Year Structural & 3-Year Upholstery Warranty',
    rating: 4.9,
    reviewCount: 18,
    badge: 'Premium',
    inStock: true
  },
  {
    id: 'p3',
    name: 'Arc Accent Chair',
    slug: 'arc-accent-chair',
    category: 'chairs',
    subcategory: 'Accent Chairs',
    room: 'Living Room',
    price: 18990,
    originalPrice: 24990,
    shortDescription: 'Mid-century modern accent chair in solid walnut wood and sage green velvet.',
    description: 'Make a design statement with the Arc Accent Chair. Inspired by classical architectural structures, this chair features handcrafted solid walnut wood framing with elegant spindle spindles. The plush seat is upholstered in a rich sage green velvet that catches the light beautifully, making it the perfect corner companion.',
    material: 'Solid Walnut Wood & Velvet Upholstery',
    wood: 'Walnut Wood',
    finish: 'Natural Wax Finish',
    dimensions: { width: 72, depth: 78, height: 86, unit: 'cm' },
    weight: 18,
    images: ['/images/product-accent-chair.png'],
    features: [
      'Built with premium walnut wood showcasing natural grain details',
      'Luxe, soft-touch sage green velvet upholstery',
      'Ergonomically angled back support with artisan spindle styling',
      'Dense cushion padding for long seating hours',
      'Compact footprint perfect for bedroom corners or study rooms'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Walnut Wood', 'Sheesham Wood', 'Teak Wood'],
      finishes: ['Natural Finish', 'Walnut Finish', 'Ebonized Black'],
      fabrics: ['Sage Green Velvet', 'Blush Pink Velvet', 'Rust Velvet', 'Cream Bouclé'],
    },
    emiStarting: 910,
    deliveryTime: '2-3 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.7,
    reviewCount: 42,
    badge: 'Best Seller',
    inStock: true
  },
  {
    id: 'p4',
    name: 'Haven Leatherette Recliner',
    slug: 'haven-recliner',
    category: 'chairs',
    subcategory: 'Recliners',
    room: 'Home Office',
    price: 34990,
    originalPrice: 42990,
    shortDescription: 'Ultra-plush manual recliner chair upholstered in rich brown antique leatherette.',
    description: 'The Haven Recliner brings ultimate comfort to your home library or study space. Structured with high-strength metal recline mechanisms fitted inside a solid Sheesham wood base frame, this chair is padded with high-resilience foam and clad in heavy-duty antique-look brown leatherette. Reclines to multiple angles with a smooth side lever pull.',
    material: 'Solid Wood, Metal Mechanism & Leatherette',
    wood: 'Sheesham Wood',
    finish: 'Honey Finish',
    dimensions: { width: 85, depth: 95, height: 102, unit: 'cm' },
    weight: 35,
    images: ['/images/product-accent-chair.png'],
    features: [
      'Heavy-duty alloy steel recline frame mechanism',
      'Base wrapped in solid Sheesham wood with warm honey stain',
      'Waterproof, easy-to-clean antique brown leatherette fabric',
      'Comfort pillow top armrests and lumbar cushion support',
      'Reclines up to 150 degrees for ultimate power naps'
    ],
    customizable: false,
    deliveryTime: '2 weeks',
    warranty: '5-Year Structural & Mechanism Warranty',
    rating: 4.6,
    reviewCount: 29,
    inStock: true
  },
  {
    id: 'p5',
    name: 'Vertex Hydraulic Storage Bed',
    slug: 'vertex-storage-bed',
    category: 'beds',
    subcategory: 'Storage Beds',
    room: 'Bedroom',
    price: 62990,
    originalPrice: 74990,
    shortDescription: 'Solid Teak wood King size bed with seamless gas-lift hydraulic storage.',
    description: 'Maximize space in style with the Vertex Storage Bed. Constructed entirely out of A-grade seasoned Teak wood, this King bed comes integrated with premium German gas-lift hydraulic brackets, allowing you to lift the mattress frame effortlessly. The headboard showcases beautiful hand-joined wooden paneling, expressing the natural complexity of teak wood grain.',
    material: 'Solid Teak Wood & Premium MDF (storage boxes)',
    wood: 'Teak Wood',
    finish: 'Walnut Finish',
    dimensions: { width: 195, depth: 210, height: 110, unit: 'cm' },
    weight: 90,
    storage: true,
    images: ['/images/product-bed.png'],
    features: [
      '100% solid seasoned Teak wood headboard and frame',
      'High-grade German gas-lift hydraulic mechanism with safety lock',
      'Massive dust-free storage compartments inside base',
      'Strong metal grid mattress base supporting up to 450kg',
      'Warm satin-smooth walnut polish'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Teak Wood', 'Sheesham Wood'],
      finishes: ['Walnut Finish', 'Natural Teak Finish', 'Mahogany Finish'],
      sizes: ['King Size (180x200cm mattress)', 'Queen Size (150x200cm mattress)']
    },
    emiStarting: 3010,
    deliveryTime: '3-4 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.9,
    reviewCount: 51,
    badge: 'Popular',
    inStock: true
  },
  {
    id: 'p6',
    name: 'Float Platform Bed',
    slug: 'float-platform-bed',
    category: 'beds',
    subcategory: 'Platform Beds',
    room: 'Bedroom',
    price: 52990,
    originalPrice: 64990,
    shortDescription: 'Minimalist low-profile platform bed crafted from solid Mango wood.',
    description: 'The Float Platform Bed offers a clean-lined, minimalist aesthetic for the modern bedroom. Handcrafted from sustainably farmed solid Mango wood, it features a warm natural honey color. The low-slung platform design supports the mattress directly with sturdy slats, removing the need for a bulky box spring.',
    material: 'Solid Mango Wood',
    wood: 'Mango Wood',
    finish: 'Natural Honey Finish',
    dimensions: { width: 165, depth: 205, height: 95, unit: 'cm' },
    weight: 65,
    storage: false,
    images: ['/images/hero-bedroom.png'],
    features: [
      'Made from sustainable Mango wood with rich color variations',
      'Low-profile Scandinavian style platform construction',
      'Angled organic wood headboard for comfortable reading support',
      'Thick wood slats eliminate the need for a box spring',
      'Non-toxic matte coating highlights natural grain patterns'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Mango Wood', 'Sheesham Wood'],
      finishes: ['Natural Finish', 'Walnut Finish', 'Teak Honey Finish'],
      sizes: ['Queen Size', 'King Size']
    },
    emiStarting: 2540,
    deliveryTime: '3 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.8,
    reviewCount: 22,
    badge: 'New',
    inStock: true
  },
  {
    id: 'p7',
    name: 'Luna Side Table',
    slug: 'luna-bedside-table',
    category: 'tables',
    subcategory: 'Side Tables',
    room: 'Bedroom',
    price: 12990,
    originalPrice: 16990,
    shortDescription: 'Compact solid wood nightstand with drawer and open shelf storage.',
    description: 'The Luna Bedside Table combines functional storage with a compact silhouette. Handcrafted from solid Sheesham wood, it fits snugly next to any modern platform or storage bed. Features one smooth pull-out drawer with high-grade metal runners and an open bottom cubby for books and magazines.',
    material: 'Solid Sheesham Wood',
    wood: 'Sheesham Wood',
    finish: 'Walnut Finish',
    dimensions: { width: 50, depth: 40, height: 55, unit: 'cm' },
    weight: 12,
    images: ['/images/product-coffee-table.png'],
    features: [
      'Solid Sheesham wood structure with a beautiful grain texture',
      'Single drawer with premium soft-close drawer slides',
      'Sleek brass metal handle accent',
      'Open bottom shelf for books, tablets or storage basket',
      'Finished on all sides to allow flexible room placement'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Sheesham Wood', 'Teak Wood'],
      finishes: ['Walnut Finish', 'Honey Finish', 'Natural Finish'],
    },
    emiStarting: 620,
    deliveryTime: '2 weeks',
    warranty: '5-Year Structural Warranty',
    rating: 4.7,
    reviewCount: 30,
    inStock: true
  },
  {
    id: 'p8',
    name: 'Aura Solid Wood Dresser',
    slug: 'aura-dresser',
    category: 'beds',
    subcategory: 'Dressers & Dressing Tables',
    room: 'Bedroom',
    price: 28990,
    originalPrice: 34990,
    shortDescription: 'Beautiful solid Sheesham wood vanity dresser with 4 drawers and full mirror.',
    description: 'Add storage and daily convenience with the Aura Dresser. Handcrafted in Rajasthan, this piece features 4 deep pull-out drawers for accessories, an integrated tall glass vanity mirror, and a small countertop. The drawers are built with traditional wood-on-wood sliders to preserve classic joinery standards.',
    material: 'Solid Sheesham Wood & Mirror Glass',
    wood: 'Sheesham Wood',
    finish: 'Honey Finish',
    dimensions: { width: 80, depth: 45, height: 180, unit: 'cm' },
    weight: 42,
    images: ['/images/product-coffee-table.png'],
    features: [
      'Solid Sheesham wood construction for lifetime durability',
      'Integrated high-definition distortion-free glass mirror',
      'Four drawers with ample storage for makeup and accessories',
      'Hand-crafted round wooden pulls',
      'Clean sleek vertical design saving bedroom floor area'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Sheesham Wood', 'Teak Wood'],
      finishes: ['Honey Finish', 'Walnut Finish', 'White Wash Finish'],
    },
    emiStarting: 1390,
    deliveryTime: '3 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.5,
    reviewCount: 15,
    inStock: true
  },
  {
    id: 'p9',
    name: 'Slab 6-Seater Dining Table',
    slug: 'slab-6-seater-dining-table',
    category: 'dining',
    subcategory: 'Dining Tables',
    room: 'Dining Room',
    price: 38990,
    originalPrice: 46990,
    shortDescription: 'Solid Sheesham wood 6-seater dining table with natural raw wood edges.',
    description: 'Bring the beauty of raw nature to your dining room. The Slab Dining Table features a thick solid Sheesham wood tabletop showcasing organic natural live edges and contrasting sapwood highlights. Supporting the heavy wood top are minimalist powder-coated matte black metal legs, offering a stunning industrial-meets-natural design.',
    material: 'Solid Sheesham Wood & Powder-Coated Metal Legs',
    wood: 'Sheesham Wood',
    finish: 'Natural Matte Finish',
    dimensions: { width: 180, depth: 90, height: 76, unit: 'cm' },
    weight: 55,
    seatingCapacity: 6,
    images: ['/images/product-dining.png'],
    features: [
      '40mm thick solid Sheesham wood tabletop with organic live edges',
      'Industrial grade sturdy heavy-duty steel trapezoid legs',
      'Stains and water-resistant polyurethane clear matte seal coating',
      'Seats 6 people comfortably with generous elbow room',
      'Easy assembly with pre-drilled metal insert threads'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Sheesham Wood', 'Teak Wood'],
      finishes: ['Natural Finish', 'Honey Finish', 'Walnut Finish'],
      sizes: ['6-Seater (180x90cm)', '8-Seater (220x100cm)', '4-Seater (120x80cm)']
    },
    emiStarting: 1870,
    deliveryTime: '3-4 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.9,
    reviewCount: 26,
    badge: 'Craftsman Choice',
    inStock: true
  },
  {
    id: 'p10',
    name: 'Horizon Teak Dining Set (4+Bench)',
    slug: 'horizon-4-seater-dining-set',
    category: 'dining',
    subcategory: 'Dining Sets',
    room: 'Dining Room',
    price: 48990,
    originalPrice: 58990,
    shortDescription: 'Complete premium dining room set with 1 table, 4 upholstered chairs, and 1 bench.',
    description: 'The Horizon Dining Set is a magnificent collection made for modern homes. Crafted entirely from premium seasoned solid Teak wood, the set consists of a clean rectangular dining table, four solid back dining chairs upholstered in charcoal linen cushion, and one matching seating bench. This setup provides flexible dining arrangements while minimizing visual space.',
    material: 'Solid Teak Wood & Linen Cushions',
    wood: 'Teak Wood',
    finish: 'Walnut Finish',
    dimensions: { width: 160, depth: 90, height: 76, unit: 'cm' },
    weight: 80,
    seatingCapacity: 6,
    images: ['/images/product-dining.png'],
    features: [
      'Full dining set crafted in premium grade A Teak wood',
      'Upholstered chair seats with 32-density comfortable foam padding',
      'Double-cross backrest design for strong spinal support',
      'Matching bench slides completely underneath the table when not in use',
      'Durable multi-layer satin lacquer finish'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Teak Wood', 'Sheesham Wood'],
      finishes: ['Walnut Finish', 'Natural Teak Finish', 'Honey Finish'],
      fabrics: ['Charcoal Linen', 'Teal Velvet', 'Cream Cotton'],
    },
    emiStarting: 2350,
    deliveryTime: '4 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.8,
    reviewCount: 19,
    inStock: true
  },
  {
    id: 'p11',
    name: 'Canyon Live-Edge Coffee Table',
    slug: 'canyon-coffee-table',
    category: 'tables',
    subcategory: 'Coffee Tables',
    room: 'Living Room',
    price: 15990,
    originalPrice: 19990,
    shortDescription: 'Solid wood coffee table featuring a rustic live-edge design and metal hairpin legs.',
    description: 'Add character to your lounge with the Canyon Coffee Table. Handcrafted using a single log slice of solid Sheesham wood, it displays organic wavy lines, wood knots, and warm color swirls. Balanced on three powder-coated black hairpin metal legs, this piece brings a rustic mid-century feel to the room.',
    material: 'Solid Sheesham Wood & Steel legs',
    wood: 'Sheesham Wood',
    finish: 'Honey Natural Finish',
    dimensions: { width: 100, depth: 60, height: 42, unit: 'cm' },
    weight: 15,
    images: ['/images/product-coffee-table.png'],
    features: [
      'Unique live edge tabletop — no two tables are exactly identical',
      'Sturdy three-rod iron hairpin legs with floor protector caps',
      'Warm natural honey tone finish sealing raw wood beauty',
      'Compact height matching standard modern low-profile sofas',
      'Lightweight yet structurally incredibly solid'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Sheesham Wood', 'Teak Wood', 'Mango Wood'],
      finishes: ['Honey Finish', 'Walnut Finish', 'Natural Finish'],
    },
    emiStarting: 760,
    deliveryTime: '2 weeks',
    warranty: '10-Year Structural Warranty',
    rating: 4.8,
    reviewCount: 37,
    badge: 'Popular',
    inStock: true
  },
  {
    id: 'p12',
    name: 'Portal Console Table',
    slug: 'portal-console-table',
    category: 'tables',
    subcategory: 'Console Tables',
    room: 'Living Room',
    price: 22990,
    originalPrice: 28990,
    shortDescription: 'Elegant entryway console table in Mango wood with white-washed details.',
    description: 'The Portal Console Table is an exquisite piece that defines the entryway. Carved out of solid Mango wood, it features traditional Rajasthani floral lattice hand-carving along the front drawer faces. Finished with a subtle white wash overlay that highlights the detailed carvings, it coordinates three functional storage drawers.',
    material: 'Solid Mango Wood',
    wood: 'Mango Wood',
    finish: 'White Wash Finish',
    dimensions: { width: 120, depth: 35, height: 78, unit: 'cm' },
    weight: 22,
    images: ['/images/product-coffee-table.png'],
    features: [
      'Carved floral lattice drawer front design inspired by Rajasthani craftsmanship',
      'Made from high-quality Mango wood with a white-washed finish',
      'Three slide-out drawers for entry-hall keys and mail',
      'Sleek 35cm shallow depth fits narrow corridors and entryways',
      'Sturdy spindle turned legs'
    ],
    customizable: true,
    customizationOptions: {
      materials: ['Mango Wood', 'Sheesham Wood'],
      finishes: ['White Wash Finish', 'Natural Mango Finish', 'Walnut Finish'],
    },
    emiStarting: 1100,
    deliveryTime: '2-3 weeks',
    warranty: '5-Year Structural Warranty',
    rating: 4.6,
    reviewCount: 11,
    inStock: true
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}

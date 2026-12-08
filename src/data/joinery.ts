export type ProjectCategory = "All" | "Kitchens" | "Built-Ins" | "Vanities";

export interface Commission {
  slug: string;
  index: string;
  title: string;
  neighborhood: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  timber: string;
  profile: string;
  hardware: string;
  dimensions: string;
  summary: string;
  narrative: string;
  deliverables: string[];
  image: string;
  plate: "kitchen-oak" | "butler-pantry" | "walnut-hearth" | "mudroom-spruce" | "ensuite-fluted" | "dovetail-study";
}

export const COMMISSIONS: Commission[] = [
  {
    slug: "altadore-scullery-bar",
    index: "01",
    title: "Altadore Butler’s Pantry",
    neighborhood: "Altadore, Calgary",
    category: "Kitchens",
    year: "2026",
    timber: "2K Charcoal Lacquer · White Oak",
    profile: "True Beaded Inset Cabinetry",
    hardware: "Unlacquered Brass · Hawa Pocket",
    dimensions: "11′ 2″ Galley · 9′ 6″ Ceiling",
    summary:
      "Floor-to-ceiling inset charcoal millwork with retracting pocket doors, veined quartz, and open white oak shelves.",
    narrative:
      "Tucked behind the main entertaining space in Altadore, this scullery hides espresso preparation and secondary dishwashing behind precision Hawa pocket doors. Catalyzed 2K matte lacquer over moisture-resistant HDF holds crisp edges through dry Chinook cycles.",
    deliverables: [
      "Retracting Hawa Concepta pocket door enclosure",
      "True 1/16″ beaded face-frame inset joinery",
      "Floating rift-cut white oak display shelving",
      "Hardwired unlacquered brass picture lighting",
    ],
    image: "/images/butler-pantry.jpg",
    plate: "butler-pantry",
  },
  {
    slug: "elbow-park-timber-kitchen",
    index: "02",
    title: "Elbow Park Oak & Slat Dining",
    neighborhood: "Elbow Park, Calgary",
    category: "Kitchens",
    year: "2026",
    timber: "Natural Oak · Matte Cream Slab",
    profile: "1.5 mm Shadow-Gap & Vertical Slat Feature",
    hardware: "Blum Legrabox · Integrated Channels",
    dimensions: "16′ 6″ Wall Run · Custom Slat Backdrop",
    summary:
      "Warm natural oak millwork wrapping clean matte slab cabinetry alongside a vertical architectural slat dining wall.",
    narrative:
      "Designed for an inner-city infill in Elbow Park, this bright kitchen pairs seamless matte cream lower cabinets with warm vertical oak framing and an integrated architectural slat dining alcove.",
    deliverables: [
      "Full-height natural oak cabinetry surround",
      "Vertical solid oak architectural slat wall",
      "Matte cream flush slab base doors",
      "Precision scribed ceiling shadow-gap trim",
    ],
    image: "/images/hero-dining-wood.jpg",
    plate: "kitchen-oak",
  },
  {
    slug: "mount-royal-walnut-kitchen",
    index: "03",
    title: "Mount Royal Inset Estate Kitchen",
    neighborhood: "Mount Royal, Calgary",
    category: "Kitchens",
    year: "2025",
    timber: "Inset White Oak · Slate Blue Island",
    profile: "Coffered Millwork & Beaded Inset",
    hardware: "Blum Tip-On · Polished Nickel",
    dimensions: "20′ 0″ Perimeter · 12′ 0″ Island",
    summary:
      "Full-height inset perimeter cabinetry anchored by a slate-toned estate island, custom range hood, and wide-plank white oak floors.",
    narrative:
      "Crafted for a heritage estate in Upper Mount Royal, this commission unites architectural ceiling coffers with tall inset refrigerator paneling and a deep slate furniture-style island.",
    deliverables: [
      "Architectural coffered ceiling millwork",
      "Full-height paneled Sub-Zero refrigerator wall",
      "Custom slate-lacquered gathering island",
      "Acclimatized moisture-balanced cabinet interiors",
    ],
    image: "/images/kitchen-hamptons.jpg",
    plate: "walnut-hearth",
  },
  {
    slug: "briar-hill-ensuite-vanity",
    index: "04",
    title: "Briar Hill Timber & Stone Ensuite",
    neighborhood: "Briar Hill, Calgary",
    category: "Vanities",
    year: "2025",
    timber: "Smoked Oak Paneling · Veined Marble",
    profile: "Mitered Stone Apron & Flush Timber",
    hardware: "Concealed U-Cut Plumbing Drawers",
    dimensions: "8′ 4″ Floating Vanity · Full Wall Clad",
    summary:
      "Cantilevered veined black marble vanity anchored against warm timber wall paneling and a frameless architectural mirror.",
    narrative:
      "Sealed in marine-grade conversion varnish to handle daily bathroom steam, this Briar Hill ensuite wraps warm horizontal timber tones around a dramatic mitered black marble vanity deck.",
    deliverables: [
      "Cantilevered mitered stone vanity & vessel sink",
      "Moisture-sealed architectural timber wall cladding",
      "Custom U-cut plumbing drawers with dividers",
      "Flush wall-integrated cistern & mirror framing",
    ],
    image: "/images/bath-7045352.jpg",
    plate: "ensuite-fluted",
  },
  {
    slug: "springbank-suite-millwork",
    index: "05",
    title: "Springbank Custom Suite Joinery",
    neighborhood: "Springbank, Foothills AB",
    category: "Built-Ins",
    year: "2025",
    timber: "Solid American Black Walnut · Marble",
    profile: "Turned Joinery & Mortised Headboard",
    hardware: "Blum Tandem Concealed Slides",
    dimensions: "7′ 2″ Headboard · Matching Nightstands",
    summary:
      "Bespoke solid black walnut headboard and curved marble-topped bedside cabinetry crafted for a quiet Foothills primary suite.",
    narrative:
      "Built as standalone heirloom architectural furniture in our Calgary shop, this primary suite package showcases sequential walnut grain matching, chamfered solid posts, and curved drawer fronts topped with honed marble.",
    deliverables: [
      "Book-matched solid walnut headboard frame",
      "Curved-apron marble-topped bedside cabinets",
      "Hand-rubbed hardwax oil low-VOC finish",
      "Soft-close concealed undermount drawer runners",
    ],
    image: "/images/bath-545012.jpg",
    plate: "mudroom-spruce",
  },
  {
    slug: "se-calgary-dovetail-standard",
    index: "06",
    title: "In-House Joinery & Timber Craft",
    neighborhood: "SE Calgary Workshop",
    category: "Built-Ins",
    year: "Standard",
    timber: "Solid White Oak, Maple & Walnut",
    profile: "Hand-Fitted Planes, Squares & Dovetails",
    hardware: "Blum Movento Synchronized Runners",
    dimensions: "0.5 mm Tolerance Standard",
    summary:
      "Every Northline cabinet box, drawer divider, and scribe panel is milled, hand-planed, and acclimatized in our SE Calgary shop.",
    narrative:
      "Longevity lives inside the cabinet box. We combine CNC nesting with traditional hand-plane fitting, kiln-dried solid hardwood drawer sides, and 6–7% Alberta moisture conditioning before anything leaves our shop floor.",
    deliverables: [
      "5/8″ solid hardwood dovetail drawer boxes",
      "Custom tiered spice & knife block inserts",
      "9-ply Baltic birch & NAUF maple interiors",
      "Acclimatized to 6–7% Alberta moisture target",
    ],
    image: "/images/kitchen-jeremy.jpg",
    plate: "dovetail-study",
  },
];

export interface TimberSpec {
  id: string;
  name: string;
  code: string;
  finish: string;
  swatchHex: string;
  swatchSecondary: string;
  summary: string;
  core: string;
  moisture: string;
  applications: string;
  edgeDetail: string;
}

export const TIMBER_LIBRARY: TimberSpec[] = [
  {
    id: "rift-oak",
    name: "Rift-Cut White Oak",
    code: "NL // OAK-01",
    finish: "Raw Matte Conversion Varnish",
    swatchHex: "#B89163",
    swatchSecondary: "#8C6539",
    summary:
      "Tight, straight vertical grain milled without busy cathedral arches. Finished in an ultra-matte 5-sheen topcoat that preserves the tactile feel of raw timber while repelling kitchen oils and water.",
    core: "Balanced 9-Ply Baltic Birch / NAUF Core",
    moisture: "6% – 7% Acclimatized in SE Calgary",
    applications: "Kitchens, Fluted Islands, Floating Vanities",
    edgeDetail: "1.5 mm Solid Hardwood Edge & Shadow Reveal",
  },
  {
    id: "black-walnut",
    name: "American Black Walnut",
    code: "NL // WAL-02",
    finish: "Hand-Rubbed Hardwax Oil",
    swatchHex: "#553A26",
    swatchSecondary: "#322014",
    summary:
      "Rich chocolate heartwood sequenced sequentially from a single flitch so grain flows seamlessly across every drawer bank and upper door.",
    core: "Quarter-Sawn Veneer on Balanced Maple Core",
    moisture: "6% – 7% Climate-Stabilized Shop",
    applications: "Living Built-Ins, Libraries, Feature Islands",
    edgeDetail: "Mitered Grain-Wrapped Waterfall Returns",
  },
  {
    id: "spruce-lacquer",
    name: "Foothills 2K Lacquer",
    code: "NL // LAC-03",
    finish: "Catalyzed Italian Matte Polyurethane",
    swatchHex: "#39453B",
    swatchSecondary: "#242D26",
    summary:
      "Two-part catalyzed polyurethane sprayed in our dust-free booth over high-density moisture-resistant HDF. Zero wood-grain telegraphing and high impact resistance for busy family homes.",
    core: "High-Density Moisture-Resistant HDF",
    moisture: "Zero-Movement Dimensional Stability",
    applications: "Inset Kitchens, Mudrooms, Butler’s Pantries",
    edgeDetail: "Beaded Face-Frame Inset or 3 mm Micro-Shaker",
  },
  {
    id: "smoked-ash",
    name: "Thermally Smoked Ash",
    code: "NL // ASH-04",
    finish: "Wire-Brushed Satin Seal",
    swatchHex: "#7A6958",
    swatchSecondary: "#4B3F33",
    summary:
      "Kiln-modified North American ash heated without chemicals to achieve a uniform espresso-taupe tone through the entire board — exceptionally stable during dry Calgary Chinook swings.",
    core: "Thermally Modified Solid & Balanced Veneer",
    moisture: "5% – 6% Low-Hygroscopic Equilibrium",
    applications: "Dry Bars, Acoustic Slat Walls, Dressing Rooms",
    edgeDetail: "Continuous Fluted & Chamfered Finger Pulls",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Architectural Consult & Laser Measure",
    timing: "Week 01 · On-Site or Plans",
    description:
      "We review architectural blueprints or laser-scan your Calgary residence down to the millimetre, mapping workflow, appliance specs, and budget clarity.",
  },
  {
    step: "02",
    title: "Shop Drawings & Physical Sample Boards",
    timing: "Weeks 02–03 · Design Sign-Off",
    description:
      "Full 3D cabinet elevations, interior drawer layouts, and hand-finished timber and lacquer sample boards delivered to view in your home’s natural light.",
  },
  {
    step: "03",
    title: "Precision Milling in SE Calgary",
    timing: "Weeks 04–09 · In-House Build",
    description:
      "CNC nesting meets traditional dovetail joinery, grain-matching, and catalyzed finishing inside our climate-controlled Southeast Calgary facility.",
  },
  {
    step: "04",
    title: "Scribed White-Glove Installation",
    timing: "Week 10 · Maker-Installed",
    description:
      "The same cabinetmakers who built your millwork scribe every filler to your walls, level islands for stone templating, and tune every hinge.",
  },
];

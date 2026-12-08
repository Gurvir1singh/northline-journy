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
    title: "Dark Pantry & Coffee Bar",
    neighborhood: "Altadore, Calgary",
    category: "Kitchens",
    year: "2026",
    timber: "Matte Charcoal Paint & White Oak",
    profile: "Flush Inset Doors",
    hardware: "Brass Handles & Pocket Doors",
    dimensions: "11 ft Wide · Full Ceiling Height",
    summary:
      "A hidden coffee bar and pantry with pocket doors that tuck away, solid white oak shelves, and brass lights.",
    narrative:
      "We built this pantry right off the main kitchen in Altadore. The tall pocket doors slide neatly out of sight while you make coffee, and the solid oak shelves keep everyday mugs and dishes easy to reach.",
    deliverables: [
      "Tall pocket doors that slide out of the way",
      "Solid white oak open shelves",
      "Built-in wine fridge and prep sink cabinet",
      "Soft-close solid wood drawers",
    ],
    image: "/images/butler-pantry.jpg",
    plate: "butler-pantry",
  },
  {
    slug: "elbow-park-timber-kitchen",
    index: "02",
    title: "Oak Kitchen & Dining Wall",
    neighborhood: "Elbow Park, Calgary",
    category: "Kitchens",
    year: "2026",
    timber: "Natural Oak & Matte White Doors",
    profile: "Clean Flat Doors & Wood Slats",
    hardware: "Soft-Close Drawers",
    dimensions: "16 ft Kitchen Run",
    summary:
      "Warm natural oak cabinets paired with clean white drawers and a wood slat wall behind the dining table.",
    narrative:
      "Made for a bright family home in Elbow Park. Warm oak frames the room and matches the wood slat wall behind the dining chairs, keeping the kitchen calm and open.",
    deliverables: [
      "Full-height natural oak pantry storage",
      "Custom wood slat wall for the dining space",
      "Smooth flat white lower cabinets",
      "Built to fit tight against every wall",
    ],
    image: "/images/hero-dining-wood.jpg",
    plate: "kitchen-oak",
  },
  {
    slug: "mount-royal-walnut-kitchen",
    index: "03",
    title: "Bright White & Slate Kitchen",
    neighborhood: "Mount Royal, Calgary",
    category: "Kitchens",
    year: "2025",
    timber: "White Shaker & Slate Blue Island",
    profile: "Classic Shaker & Wood Ceiling",
    hardware: "Polished Nickel Pulls",
    dimensions: "20 ft Kitchen · 12 ft Island",
    summary:
      "A big, bright family kitchen with white shaker cabinets, a slate island for seating, and wide oak floors.",
    narrative:
      "Built for a heritage home in Mount Royal. The large island holds deep pots and pans on one side and gives the family plenty of room to sit and eat on the other.",
    deliverables: [
      "Large slate-painted island with seating",
      "Built-in fridge panels that match the doors",
      "Glass upper cabinets with warm lights",
      "Custom wood trim all the way to the ceiling",
    ],
    image: "/images/kitchen-hamptons.jpg",
    plate: "walnut-hearth",
  },
  {
    slug: "briar-hill-ensuite-vanity",
    index: "04",
    title: "Wood & Stone Bathroom",
    neighborhood: "Briar Hill, Calgary",
    category: "Vanities",
    year: "2025",
    timber: "Warm Oak & Black Marble",
    profile: "Floating Counter & Wood Walls",
    hardware: "Hidden Soft-Close Drawers",
    dimensions: "8 ft Floating Vanity",
    summary:
      "A calm bathroom with warm wood walls, a floating black marble counter, and moisture-safe finishes.",
    narrative:
      "Sealed with a tough waterproof topcoat made for daily bathroom steam. The floating marble counter leaves the floor open and easy to clean.",
    deliverables: [
      "Floating stone counter with vessel sink",
      "Waterproof sealed wood wall panels",
      "Deep vanity drawers built around plumbing",
      "Clean frameless mirror above the sink",
    ],
    image: "/images/bath-7045352.jpg",
    plate: "ensuite-fluted",
  },
  {
    slug: "springbank-suite-millwork",
    index: "05",
    title: "Walnut Bedroom Furniture",
    neighborhood: "Springbank, AB",
    category: "Built-Ins",
    year: "2025",
    timber: "Solid Dark Walnut & Marble",
    profile: "Smooth Curved Drawers",
    hardware: "Hidden Undermount Slides",
    dimensions: "Custom Bed Frame & Nightstands",
    summary:
      "A custom dark walnut headboard paired with curved bedside drawers topped in real marble.",
    narrative:
      "Built like fine furniture in our Calgary shop. The smooth walnut grain wraps around the curved nightstand fronts and keeps the bedroom peaceful.",
    deliverables: [
      "Solid walnut headboard built to size",
      "Curved bedside drawers with marble tops",
      "Natural low-odor oil finish",
      "Quiet soft-close drawer slides",
    ],
    image: "/images/bath-545012.jpg",
    plate: "mudroom-spruce",
  },
  {
    slug: "se-calgary-dovetail-standard",
    index: "06",
    title: "Wood Beam Kitchen",
    neighborhood: "SE Calgary",
    category: "Built-Ins",
    year: "2025",
    timber: "Solid Birch & Dark Stone",
    profile: "Flat Wood Fronts",
    hardware: "Heavy-Duty Soft Close",
    dimensions: "Custom Kitchen & Dining",
    summary:
      "Warm wood ceilings, a birch kitchen island, and a matching solid wood dining table built to last.",
    narrative:
      "Designed for easy everyday cooking. Tough birch fronts and dark stone counters handle busy family dinners without showing wear.",
    deliverables: [
      "Solid birch island with bar seating",
      "Matching solid wood dining table",
      "Strong dovetail drawer boxes inside",
      "Built and fitted by our Calgary crew",
    ],
    image: "/images/kitchen-jeremy.jpg",
    plate: "dovetail-study",
  },
];

export interface TimberSpec {
  id: string;
  name: string;
  finish: string;
  swatchHex: string;
  swatchSecondary: string;
  summary: string;
  feel: string;
  winterSafe: string;
  bestFor: string;
  doorEdge: string;
}

export const TIMBER_LIBRARY: TimberSpec[] = [
  {
    id: "rift-oak",
    name: "White Oak",
    finish: "Smooth Matte Clear Coat",
    swatchHex: "#C4A378",
    swatchSecondary: "#9B784E",
    summary:
      "Clean, straight wood grain with a soft natural colour. Sealed so water, coffee, and cooking oils wipe right off.",
    feel: "Warm, light wood grain",
    winterSafe: "Dried for dry Calgary winters",
    bestFor: "Kitchens, islands & vanities",
    doorEdge: "Clean flat or fluted doors",
  },
  {
    id: "black-walnut",
    name: "Dark Walnut",
    finish: "Hand-Rubbed Natural Oil",
    swatchHex: "#5C402B",
    swatchSecondary: "#382416",
    summary:
      "Rich brown hardwood matched across every door so the wood pattern flows smoothly from one cabinet to the next.",
    feel: "Smooth, rich dark wood",
    winterSafe: "Balanced core prevents bending",
    bestFor: "Living rooms, libraries & islands",
    doorEdge: "Smooth seamless wood edges",
  },
  {
    id: "spruce-lacquer",
    name: "Pistachio & Green Paint",
    finish: "Tough Matte Finish",
    swatchHex: "#6A8A62",
    swatchSecondary: "#455E40",
    summary:
      "Sprayed in our clean paint booth with a smooth, tough matte coat that stands up to muddy boots, kids, and daily cooking.",
    feel: "Velvet smooth painted finish",
    winterSafe: "Never cracks or shrinks in cold",
    bestFor: "Pantries, mudrooms & kitchens",
    doorEdge: "Shaker or flat modern doors",
  },
  {
    id: "smoked-ash",
    name: "Smoked Ash",
    finish: "Satin Seal Coat",
    swatchHex: "#7A6B5C",
    swatchSecondary: "#4D4238",
    summary:
      "Warm grey-brown wood that adds cozy contrast without looking too dark. Great for bars, bathrooms, and closets.",
    feel: "Lightly textured wood grain",
    winterSafe: "Extra stable in dry Alberta air",
    bestFor: "Bathrooms, bars & closets",
    doorEdge: "Simple finger-pull doors",
  },
];

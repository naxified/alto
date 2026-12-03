import type { Coffee, CoffeeId, Size } from "@/types/coffee.types";

const img = (id: CoffeeId) => ({ studio: `/images/coffees/${id}-studio.jpg`, mist: `/images/coffees/${id}-mist.jpg`, cut: `/images/coffees/${id}-cut.webp` });

/** The five Alto coffees. Sample content for a design concept. */
export const COFFEES: Coffee[] = [
  {
    id: "summit",
    name: "Summit",
    kind: "House blend",
    origin: "Ethiopia and Colombia",
    country: "Blend",
    alt: 1900,
    altLabel: "1,800 to 2,100 m",
    price: 19,
    roast: "Medium",
    notes: ["Dark chocolate", "Cherry", "Brown sugar"],
    bg: "#141518",
    fg: "#FFFFFF",
    producer: "Two partner co-ops",
    region: "Sidama and Huila",
    variety: "Heirloom, Caturra",
    process: "Washed",
    harvest: "Spring 2026",
    desc: "Our everyday coffee. Two high-grown coffees, roasted to medium, for a cup that is round and chocolatey with a little red-fruit lift. Easy in any brewer, great with milk.",
    rating: 4.9,
    reviews: 318,
    img: img("summit"),
  },
  {
    id: "hambela",
    name: "Hambela",
    kind: "Single origin",
    origin: "Guji, Ethiopia",
    country: "Ethiopia",
    alt: 2300,
    altLabel: "2,300 m",
    price: 24,
    roast: "Light",
    notes: ["Blueberry", "Jasmine", "Bergamot"],
    bg: "#C5CAF4",
    fg: "#141738",
    producer: "640 smallholder farmers",
    region: "Hambela Wamena, Guji",
    variety: "Ethiopian heirloom",
    process: "Natural, dried on raised beds",
    harvest: "Winter 2026",
    desc: "Grown higher than anything else we roast. Slow-ripened cherries dried whole in the sun give a juicy, floral cup that tastes like blueberries and jasmine tea.",
    rating: 4.9,
    reviews: 142,
    img: img("hambela"),
  },
  {
    id: "narino",
    name: "Nariño",
    kind: "Single origin",
    origin: "Nariño, Colombia",
    country: "Colombia",
    alt: 2100,
    altLabel: "2,100 m",
    price: 22,
    roast: "Light",
    notes: ["Red apple", "Panela", "Orange"],
    bg: "#F1A98F",
    fg: "#3A1409",
    producer: "La Cumbre growers group",
    region: "La Unión, Nariño",
    variety: "Castillo, Caturra",
    process: "Washed",
    harvest: "Summer 2026",
    desc: "Volcanic soil and cold Andean nights. A clean, sweet cup of crisp red apple and panela sugar, with a bright orange finish. Lovely as pour-over or espresso.",
    rating: 4.8,
    reviews: 97,
    img: img("narino"),
  },
  {
    id: "kirinyaga",
    name: "Kirinyaga",
    kind: "Single origin",
    origin: "Kirinyaga, Kenya",
    country: "Kenya",
    alt: 1900,
    altLabel: "1,900 m",
    price: 24,
    roast: "Light",
    notes: ["Blackcurrant", "Grapefruit", "Cane sugar"],
    bg: "#B5D7C2",
    fg: "#0E2A1D",
    producer: "Kii factory members",
    region: "Slopes of Mount Kenya",
    variety: "SL28, SL34",
    process: "Washed, double fermented",
    harvest: "Winter 2026",
    desc: "From the red soils on the slopes of Mount Kenya. Big, juicy and bright, with blackcurrant and pink grapefruit and a clean cane-sugar finish.",
    rating: 4.8,
    reviews: 64,
    img: img("kirinyaga"),
  },
  {
    id: "valley",
    name: "Valley",
    kind: "Swiss Water decaf",
    origin: "Huehuetenango, Guatemala",
    country: "Guatemala",
    alt: 1950,
    altLabel: "1,950 m",
    price: 21,
    roast: "Medium",
    notes: ["Cocoa", "Almond", "Honey"],
    bg: "#E3E5E9",
    fg: "#121316",
    producer: "Finca El Mirador neighbors",
    region: "Huehuetenango highlands",
    variety: "Bourbon, Caturra",
    process: "Washed, Swiss Water decaf",
    harvest: "Spring 2026",
    desc: "All of the flavor, almost none of the caffeine. Decaffeinated with only water, so it still tastes like proper high-grown coffee: cocoa, almond and honey.",
    rating: 4.7,
    reviews: 53,
    img: img("valley"),
  },
];

export const COFFEE_BY_ID = Object.fromEntries(COFFEES.map((c) => [c.id, c])) as Record<CoffeeId, Coffee>;

export function isCoffeeId(id: string): id is CoffeeId {
  return id in COFFEE_BY_ID;
}

export const SIZES: Size[] = [
  { id: "12oz", label: "12 oz", k: 1 },
  { id: "2lb", label: "2 lb", k: 2.4 },
];

export const GRINDS = ["Whole bean", "Filter", "Espresso", "French press"] as const;

/** Orders at or above this subtotal ship free in the US. */
export const FREE_SHIP = 40;

/** Members save this share on every bag. */
export const MEMBER_SAVING = 0.15;

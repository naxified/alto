import type { MediaKey } from "@/data/media";
import type { CoffeeId } from "@/types/coffee.types";

/** Coffees the hero cycles through, with the glow colour behind each bag. */
export const HERO_ORDER: { id: CoffeeId; glow: string }[] = [
  { id: "hambela", glow: "#9AA3F5" },
  { id: "narino", glow: "#F49A78" },
  { id: "kirinyaga", glow: "#8FD3AA" },
  { id: "summit", glow: "#FFB61D" },
];

/** How long each hero coffee stays in front, in ms. */
export const HERO_DURATION = 6500;

/** The four coffees in the scroll story and range cards. */
export const RANGE: CoffeeId[] = ["hambela", "summit", "narino", "kirinyaga"];

export const PROOF: { icon: "shield" | "leaf" | "flame" | "truck"; title: string; text: string }[] = [
  { icon: "shield", title: "Specialty grade", text: "Every lot cups 86 or higher" },
  { icon: "leaf", title: "2× Fairtrade minimum", text: "Paid to every partner farm" },
  { icon: "flame", title: "Roasted every Tuesday", text: "Small batches in Denver" },
  { icon: "truck", title: "Shipped within 48 h", text: "Free US shipping over $40" },
];

export const TICK = ["Grown above 1,800 m", "Roasted every Tuesday", "Shipped in 48 hours", "Free US shipping over $40"];
export const TICK2 = ["Hambela", "Summit", "Nariño", "Kirinyaga", "Valley"];

export const STEPS: { title: string; text: string; img: MediaKey; alt: string }[] = [
  {
    title: "Grown High",
    text: "Farms between 1,800 and 2,300 meters, where cold nights let the sugars build.",
    img: "farm-rows",
    alt: "Rows of coffee plants on a mountain hillside",
  },
  {
    title: "Picked Ripe",
    text: "Only deep-red cherries, picked by hand over several passes.",
    img: "hands-pick",
    alt: "Hands picking ripe coffee cherries from the branch",
  },
  {
    title: "Roasted Tuesday",
    text: "Light, small batches in Denver, to keep the fruit the mountain gave the bean.",
    img: "roaster-beans",
    alt: "Coffee beans turning in the roaster",
  },
  {
    title: "At Your Door",
    text: "Shipped within 48 hours, with the roast date printed on the front.",
    img: "pour-into-mug",
    alt: "Fresh coffee poured into a white mug",
  },
];

export type PlanId = "explorer" | "regular" | "duo";

export const PLANS: { id: PlanId; name: string; start: CoffeeId; full: number; feat?: boolean; desc: string; perks: string[] }[] = [
  {
    id: "explorer",
    name: "Explorer",
    start: "hambela",
    full: 24,
    desc: "A different single origin every delivery, chosen by our roasters.",
    perks: ["A new farm and story in every box", "Tasting notes and a brew card", "First pick of small lots"],
  },
  {
    id: "regular",
    name: "Regular",
    start: "summit",
    full: 19,
    feat: true,
    desc: "Your favorite coffee on repeat, so you never run out.",
    perks: ["Any coffee, any grind", "Swap coffees anytime", "Free shipping on every bag"],
  },
  {
    id: "duo",
    name: "Duo",
    start: "narino",
    full: 44,
    desc: "Two bags per delivery. For households and serious drinkers.",
    perks: ["Mix any two coffees", "Best price per cup", "Free shipping on every box"],
  },
];

export const FREQUENCIES = [2, 3, 4] as const;

export const QUOTES = [
  {
    text: "The first coffee that made me stop and actually taste it. Hambela really does taste like blueberries.",
    name: "Danielle R.",
    meta: "Seattle, WA · Explorer member",
  },
  {
    text: "Roast date on the bag, at my door two days later. I can taste the difference every single morning.",
    name: "Marcus O.",
    meta: "Austin, TX · Regular member",
  },
  { text: "Skipping a delivery takes ten seconds. Summit in the morning, Valley after dinner. Perfect.", name: "Priya N.", meta: "Chicago, IL · Duo member" },
];

export const POSTS: { title: string; cat: string; time: string; img: MediaKey; alt: string }[] = [
  {
    title: "The Four-Minute Pour-Over That Never Fails",
    cat: "Brew guide",
    time: "5 min read",
    img: "pourover-kettle",
    alt: "Pour-over coffee brewing at home",
  },
  { title: "Cold Brew, Done Properly, in a Jar", cat: "Recipe", time: "4 min read", img: "cold-brew-jar", alt: "Cold brew coffee in a glass jar" },
  { title: "Espresso at Home: Start With the Grind", cat: "Brew guide", time: "7 min read", img: "espresso-tools", alt: "Espresso tools and beans on a board" },
];

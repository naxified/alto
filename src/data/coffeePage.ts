import { MEDIA } from "@/data/media";
import type { Coffee, CoffeeId } from "@/types/coffee.types";

/** Gallery for a coffee page: its two bag photos, then three brewing shots. */
export function gallery(p: Coffee) {
  return [
    { img: p.img.studio, alt: `Alto ${p.name} bag on a ${p.name} colored background` },
    { img: p.img.mist, alt: `Alto ${p.name} bag on a light grey background` },
    { img: MEDIA["pour-into-mug"], alt: "Coffee poured into a white mug" },
    { img: MEDIA["beans-dark"], alt: "Freshly roasted coffee beans" },
    { img: MEDIA["pourover-chemex"], alt: "Pour-over coffee brewing" },
  ];
}

export const ACCORDION: { title: string; paras: (p: Coffee) => string[] }[] = [
  {
    title: "Tasting and brewing",
    paras: (p) => [
      `${p.notes.join(", ")}. ${
        p.roast === "Light"
          ? "A light roast, so it shines as pour-over or filter. It also makes a bright, fruity espresso."
          : "A medium roast that works in every brewer, and loves milk."
      }`,
      "Rest the bag for two or three days after it arrives. Coffee tastes sweetest between day 4 and day 21 after roasting.",
    ],
  },
  {
    title: "Where it comes from",
    paras: (p) => [
      `${p.producer} in ${p.region}, ${p.country}, grow this coffee at ${p.altLabel}. Varieties: ${p.variety}. Process: ${p.process.toLowerCase()}.`,
      "We buy from the same people every harvest and pay at least twice the Fairtrade minimum.",
    ],
  },
  {
    title: "Shipping and returns",
    paras: () => [
      "Roasted on Tuesday and shipped by Thursday. Free US shipping over $40 and on every membership delivery.",
      "Not your cup? Tell us within 30 days and we send a different coffee or refund you.",
    ],
  },
];

export const BREWS = [
  { title: "Pour-over", text: "Bloom with twice the coffee weight in water for 40 seconds, then pour slowly in circles.", a: "22 g", b: "350 g", c: "3:30" },
  { title: "Espresso", text: "A slightly longer ratio than usual brings out the sweetness of high-grown coffee.", a: "18 g", b: "40 g", c: "28 s" },
  { title: "Cold brew", text: "Coarse grind, cold water, fridge overnight. Strain and dilute one to one with water or milk.", a: "100 g", b: "1 L", c: "16 h" },
];

/** Three sample reviews per coffee: text, name, place. */
export const REVIEWS: Record<CoffeeId, [string, string, string][]> = {
  summit: [
    ["Round, chocolatey and never bitter. My everyday bag now.", "Kara W.", "Denver, CO"],
    ["Great with oat milk. The cherry note is subtle but there.", "Tom H.", "Portland, ME"],
    ["Ordered once, joined the membership a week later.", "Ana P.", "Phoenix, AZ"],
  ],
  hambela: [
    ["Tastes like blueberry jam and jasmine tea. Unreal as a pour-over.", "Danielle R.", "Seattle, WA"],
    ["Light, juicy and so sweet. No sugar needed.", "Jon K.", "Boston, MA"],
    ["The best Ethiopian I have had outside of a café.", "Mei L.", "San Jose, CA"],
  ],
  narino: [
    ["Clean and sweet, like a crisp red apple. Lovely as espresso.", "Luis G.", "Miami, FL"],
    ["Bright but not sour. My partner who hates fruity coffee loves it.", "Sam B.", "Raleigh, NC"],
    ["Panela sweetness is spot on. Reordering.", "Erin D.", "Madison, WI"],
  ],
  kirinyaga: [
    ["Blackcurrant and grapefruit, exactly as promised. Wow.", "Chris A.", "Brooklyn, NY"],
    ["Big, juicy, complex. Best as filter.", "Hana S.", "Austin, TX"],
    ["Kenyan coffee done right. Fresh roast date every time.", "Ben T.", "Boise, ID"],
  ],
  valley: [
    ["A decaf that tastes like real coffee. Finally.", "Priya N.", "Chicago, IL"],
    ["Cocoa and almond, great after dinner.", "Grace M.", "Nashville, TN"],
    ["My doctor said cut caffeine. Valley made it easy.", "Rob F.", "Tucson, AZ"],
  ],
};

/** Main navigation. Items without an href are not part of this concept and show a note instead. */
export const NAV: { label: string; href?: string; note?: string }[] = [
  { label: "Shop coffee", href: "/coffee/summit" },
  { label: "Membership", href: "/#membership" },
  { label: "Origins", href: "/#range" },
  { label: "Journal", href: "/#journal" },
  { label: "About Us", note: "The About page is not part of this concept" },
  { label: "Contact", note: "The Contact page is not part of this concept" },
];

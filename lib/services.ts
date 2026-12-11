/**
 * Confirmed by Rusty Dec 3 ("does it all"). The trades below come from the brief (remodels, carpentry, cabinetry,
 * paint, drywall repairs, flooring, tile). The one-line descriptions are deliberately
 * plain and make no promises; Rusty should read them and strike anything he doesn't do.
 */
export type Service = { name: string; line: string; page: "repairs" | "remodels-carpentry"; /** Specific page, if one exists. */ href?: string };

export const services: Service[] = [
  { name: "Remodels", line: "Kitchens, baths and rooms that need more than a patch.", page: "remodels-carpentry" },
  { name: "Carpentry", line: "Framing, trim, stairs, doors and the odd piece that has to be built to fit.", page: "remodels-carpentry" },
  { name: "Cabinetry", line: "Cabinets hung, repaired, adjusted or built.", page: "remodels-carpentry", href: "/remodels-carpentry/cabinets" },
  { name: "Paint", line: "Interior and exterior, touch-ups to whole rooms.", page: "repairs", href: "/repairs/interior-painting" },
  { name: "Drywall repairs", line: "Holes, cracks, water spots and bad old patches.", page: "repairs", href: "/repairs/drywall" },
  { name: "Flooring", line: "Repairs, replacements and new floors.", page: "repairs", href: "/repairs/flooring" },
  { name: "Tile", line: "Cracked tile, failing grout and new tile work.", page: "repairs", href: "/repairs/tile" },
];

/** Repairs page: the small jobs people put off. Confirmed Dec 3. */
export const repairExamples = [
  "Doors that stick, sag or won't latch",
  "Drywall holes, cracks and water stains",
  "Loose or broken trim and baseboard",
  "Cracked tile and crumbling grout",
  "Damaged or squeaky flooring",
  "Paint touch-ups and whole rooms",
  "Cabinet doors and drawers that won't close right",
  "Ceiling fan swaps and leaky faucets",
  "Punch lists: a handful of small things in one visit",
];

/** Remodels & Carpentry page. Confirmed Dec 3. */
export const remodelExamples = [
  { name: "Kitchen and bath updates", line: "New cabinets, counters, tile, floors and paint, in whatever combination the room needs." },
  { name: "Finish carpentry", line: "Trim, casing, baseboard and doors fitted to walls that are never quite square." },
  { name: "Cabinetry", line: "Hanging, adjusting, repairing or building cabinets." },
  { name: "Floors and tile", line: "Tearing out what's worn and putting down what lasts." },
  { name: "Rooms that need rethinking", line: "Basements, mudrooms, a spare room that should be something else." },
];

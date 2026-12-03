/**
 * Service and rental sub-pages (Phase 1 of the 50-page plan).
 *
 * One entry per page. Each page has its own wording on purpose: no two pages share
 * paragraphs, and nothing here promises prices, timelines, reviews or years in business.
 * Anything Rusty hasn't confirmed is flagged with `confirm` and renders with a
 * "confirm with Rusty" tag, like the rest of the site's placeholders.
 *
 * Plan: https://claude.ai/artifact/SCv4iqymvjS2ptdM41z2aY
 */
import type { PhotoSlotData } from "./photos";

export type Hub = "repairs" | "remodels-carpentry" | "rentals-second-homes";

export const hubLabels: Record<Hub, string> = {
  repairs: "Repairs",
  "remodels-carpentry": "Remodels & Carpentry",
  "rentals-second-homes": "Rentals & Second Homes",
};

export type Faq = { q: string; a: string };

export type SubPage = {
  hub: Hub;
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** One line for the link card on the hub page. */
  card: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  listTitle: string;
  listIntro: string;
  items: string[];
  /** The list still needs Rusty to strike what he doesn't do. */
  confirm: boolean;
  localTitle: string;
  local: string[];
  faqs: Faq[];
  photo: PhotoSlotData;
  /** Other pages to link to: [href, label]. */
  related: [string, string][];
  ctaTitle: string;
  ctaText: string;
};

const photo = (number: string, title: string, shoot: string, file: string): PhotoSlotData => ({
  number,
  title,
  shoot,
  file,
  ratio: "4/3",
  src: null,
  alt: "",
});

export const subPages: SubPage[] = [
  {
    hub: "remodels-carpentry",
    slug: "kitchens",
    name: "Kitchen remodeling",
    card: "Cabinets, counters, tile, floors and trim, in whatever mix the room needs.",
    metaTitle: "Kitchen Remodeling in Ennis, MT",
    metaDescription:
      "Kitchen remodeling in Ennis and the Madison Valley: cabinets, counters, tile, floors, trim and paint, done by a carpenter who fits it all to the room you have.",
    eyebrow: "Kitchen remodeling · Ennis, MT",
    h1: "Kitchen remodels for valley homes and cabins.",
    intro:
      "Some kitchens need new cabinets. Some need the old ones rehung, a new counter and a floor that doesn't creak. Text Rusty photos of the room and what bugs you about it, and start from there.",
    listTitle: "What a kitchen job can include",
    listIntro: "Any mix of these. Most kitchens need three or four, not all of them.",
    items: [
      "New cabinets hung level in a room that isn't",
      "Old cabinets repaired, adjusted or refaced",
      "Counter swaps, with the trim and backsplash to match",
      "Tile backsplash and floor tile",
      "New flooring, or repairs to what's there",
      "Trim, casing and paint to finish the room",
    ],
    confirm: true,
    localTitle: "Planning around the drive to Bozeman",
    local: [
      "Cabinets, counters and tile for a Madison Valley kitchen usually come out of Bozeman or get shipped in. Ordering early, and measuring once more before anything is ordered, saves a second trip over the hill.",
      "In a cabin or older valley home, walls and floors are rarely square. That's carpentry work, and it's where a kitchen either looks built-in or looks dropped in.",
    ],
    faqs: [
      {
        q: "Can I send photos before Rusty comes out?",
        a: "Yes. Text a few photos of the kitchen and a sentence about what you want changed. Rusty will tell you whether it's a job he can take on and what he'd need to see in person.",
      },
      {
        q: "Do I have to redo the whole kitchen?",
        a: "No. Plenty of kitchen jobs are one or two things, like rehanging cabinets and replacing a counter, or new tile and paint.",
      },
      {
        q: "Who buys the cabinets and materials?",
        a: "Ask Rusty when you text. Either way, measure before ordering, because materials often come from Bozeman and a wrong size costs a trip.",
      },
    ],
    photo: photo("Slot 10", "Kitchen page: finished kitchen", "A kitchen Rusty finished, shot straight on in daylight. Landscape.", "kitchen-1.jpg"),
    related: [
      ["/remodels-carpentry/bathrooms", "Bathroom remodeling"],
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
      ["/repairs/interior-painting", "Interior painting"],
    ],
    ctaTitle: "Thinking about the kitchen?",
    ctaText: "Text Rusty a few photos of the room and what you'd change first.",
  },
  {
    hub: "remodels-carpentry",
    slug: "bathrooms",
    name: "Bathroom remodeling",
    card: "New tile, floors, vanities and the drywall behind them.",
    metaTitle: "Bathroom Remodeling in Ennis, MT",
    metaDescription:
      "Bathroom remodeling in Ennis, MT: tile, floors, vanities, trim and paint for valley homes and cabins. Text Rusty photos of the bathroom to get started.",
    eyebrow: "Bathroom remodeling · Ennis, MT",
    h1: "Bathroom updates, from new tile to a full redo.",
    intro:
      "Cracked tile, a soft spot by the tub, a vanity that's seen better days. Send Rusty photos of the bathroom and tell him what has to change and what can stay.",
    listTitle: "What a bathroom job can include",
    listIntro: "Pick what the room needs. Rusty will say if something calls for another trade.",
    items: [
      "Tile on floors, walls and tub surrounds",
      "Regrouting or replacing cracked tile",
      "New flooring after the old floor comes up",
      "Vanity and cabinet installation",
      "Drywall repair where water got in",
      "Trim, doors and paint to finish",
    ],
    confirm: true,
    localTitle: "Bathrooms in cabins and older homes",
    local: [
      "A lot of valley bathrooms were added on later or sit in old cabins, so floors slope and walls lean. Tile only lasts on a floor that's flat and stiff, which is why that part gets checked first.",
      "If the place sits empty part of the year, it helps to know about any slow leaks before the new tile goes down. Point them out when you text.",
    ],
    faqs: [
      {
        q: "Does Rusty do the plumbing too?",
        a: "Ask when you text. If a job needs a licensed plumber or electrician, Rusty will say so plainly before the work starts.",
      },
      {
        q: "Can you fix just the tile, not the whole bathroom?",
        a: "Yes. Cracked tile and failing grout are common small jobs. See the tile page for more.",
      },
      {
        q: "What should I send in my first text?",
        a: "A photo of the whole room, close-ups of the problem spots, and your town.",
      },
    ],
    photo: photo("Slot 11", "Bathroom page: finished bathroom", "A bathroom Rusty finished: tile, vanity or both. Landscape, daylight.", "bathroom-1.jpg"),
    related: [
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
      ["/repairs/drywall", "Drywall repair"],
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
    ],
    ctaTitle: "Bathroom overdue for some work?",
    ctaText: "Text Rusty a photo of the room and the spots that bother you most.",
  },
  {
    hub: "remodels-carpentry",
    slug: "finish-carpentry",
    name: "Finish carpentry & trim",
    card: "Trim, doors and stairs fitted to walls that aren't square.",
    metaTitle: "Finish Carpentry & Trim in Ennis, MT",
    metaDescription:
      "Finish carpentry in Ennis, MT: trim, casing, baseboard, doors and stairs fitted to walls that are never quite square. Rusty Wiseman, carpenter.",
    eyebrow: "Finish carpentry · Ennis, MT",
    h1: "Trim, doors and stairs fitted to the wall you actually have.",
    intro:
      "Finish carpentry is the part people see every day: the casing around a door, the baseboard along a crooked floor, the stair tread that doesn't creak. Rusty is a carpenter first, and this is the work he cares about getting right.",
    listTitle: "Finish carpentry Rusty takes on",
    listIntro: "New work or repairs to what's there.",
    items: [
      "Baseboard, casing and crown",
      "Interior doors hung and adjusted",
      "Stair treads, risers and railings",
      "Window trim and sills",
      "Wainscoting and wall paneling",
      "Matching old trim when a piece is missing",
    ],
    confirm: true,
    localTitle: "Why trim gaps open up here",
    local: [
      "Montana's dry winters pull moisture out of wood, so trim shrinks and joints open up, then close again in summer. Good joinery and the right fasteners keep that movement from showing.",
      "Log and timber homes move even more as they settle. Trim in those homes has to be fitted so it can move without splitting.",
    ],
    faqs: [
      {
        q: "Can Rusty match the trim in an older house?",
        a: "Often, yes. Send a close-up photo of the trim profile and a photo of the room. Some old profiles have to be made, and he'll tell you if that's the case.",
      },
      {
        q: "Is a few pieces of trim too small a job?",
        a: "Small jobs are welcome. Save up a few and send them as one list if you like.",
      },
    ],
    photo: photo("Slot 13", "Finish carpentry page: trim close-up", "Close-up of trim, a door casing or stair Rusty fitted. Landscape.", "finish-carpentry-1.jpg"),
    related: [
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
      ["/repairs", "Home repairs"],
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
    ],
    ctaTitle: "Trim, doors or stairs that need a carpenter?",
    ctaText: "Text Rusty a photo of the spot and what you'd like it to look like.",
  },
  {
    hub: "remodels-carpentry",
    slug: "custom-carpentry",
    name: "Custom carpentry & built-ins",
    card: "Mudroom benches, shelves and built-ins made to fit the space.",
    metaTitle: "Carpenter in Ennis, MT: Custom Carpentry & Built-ins",
    metaDescription:
      "Carpenter in Ennis, MT for built-ins, shelving, benches, mudroom storage and the odd piece that has to be built to fit. Text Rusty a photo of the space.",
    eyebrow: "Carpenter · Ennis, MT",
    h1: "Built-ins and the odd piece that has to be made to fit.",
    intro:
      "Some things you can't buy off a shelf: the bench for the mudroom, shelves for an awkward corner, a cabinet under the stairs. Send Rusty a photo and the rough size of the space.",
    listTitle: "Things Rusty builds",
    listIntro: "Built on site or in the shop, to the space you have.",
    items: [
      "Mudroom benches, hooks and boot storage",
      "Bookshelves and built-in cabinets",
      "Closet shelving and organizers",
      "Window seats",
      "Framing for small additions and wall changes",
      "Repairs to existing built-ins",
    ],
    confirm: true,
    localTitle: "Built for how people live here",
    local: [
      "Valley homes see a lot of boots, waders, skis and dogs. A good mudroom bench with somewhere to dry gear does more for a house than most bigger projects.",
      "Second homes and rentals need storage that guests can't easily break and owners can lock up between visits. Say if that's what you need.",
    ],
    faqs: [
      {
        q: "What should I send for a built-in?",
        a: "A photo of the space, the rough width, height and depth, and a photo of anything you've seen that you like.",
      },
      {
        q: "Do you build with a specific wood?",
        a: "Ask Rusty. The choice usually comes down to how it will be finished and how hard it will be used.",
      },
    ],
    photo: photo("Slot 14", "Custom carpentry page: a built-in", "A bench, shelf or built-in Rusty made, in place. Landscape.", "built-in-1.jpg"),
    related: [
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
    ],
    ctaTitle: "Got a space that needs something built?",
    ctaText: "Text Rusty a photo and the rough measurements.",
  },
  {
    hub: "repairs",
    slug: "interior-painting",
    name: "Interior painting",
    card: "Touch-ups to whole rooms, with the patching done first.",
    metaTitle: "Interior Painting in Ennis, MT",
    metaDescription:
      "Interior painting in Ennis and the Madison Valley: touch-ups, whole rooms, trim and the patching that comes first. Text Rusty a photo of the room.",
    eyebrow: "Interior painting · Ennis, MT",
    h1: "Interior painting, patching included.",
    intro:
      "A good paint job is mostly the work before the paint: filling the nail holes, fixing the cracks, sanding the old drips. Rusty does both, from a single wall to a whole house.",
    listTitle: "Painting jobs Rusty takes on",
    listIntro: "Small or large.",
    items: [
      "Touch-ups before guests or a sale",
      "Whole rooms, walls and ceilings",
      "Trim, doors and cabinets",
      "Patching and drywall repair before painting",
      "Water-stain cover-up after a leak is fixed",
      "Rental turnovers between seasons",
    ],
    confirm: true,
    localTitle: "Painting around the seasons",
    local: [
      "Indoor painting works year-round, which makes it a good winter job when outside work stops. Cold, closed-up cabins need heat for a while before paint goes on, so plan for that if the place has been empty.",
      "For rentals, a quick repaint of the high-traffic walls between seasons keeps the place looking cared for in guest photos.",
    ],
    faqs: [
      {
        q: "Do I need to pick the colors?",
        a: "Yes, or bring the paint codes from the last job. Rusty can match an existing color if you have the can or the code.",
      },
      {
        q: "Can you paint while the house is empty?",
        a: "Ask Rusty. For second homes, sort out access and heat ahead of time.",
      },
    ],
    photo: photo("Slot 16", "Interior painting page: finished room", "A room Rusty painted, with trim, in daylight. Landscape.", "interior-painting-1.jpg"),
    related: [
      ["/repairs/drywall", "Drywall repair"],
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
      ["/repairs", "Home repairs"],
    ],
    ctaTitle: "Rooms that need fresh paint?",
    ctaText: "Text Rusty a photo of each room and say whether trim and ceilings are included.",
  },
  {
    hub: "repairs",
    slug: "drywall",
    name: "Drywall repair",
    card: "Holes, cracks and water spots, patched and painted to blend in.",
    metaTitle: "Drywall Repair in Ennis, MT",
    metaDescription:
      "Drywall repair in Ennis, MT: holes, cracks, water stains and bad old patches, fixed and painted to blend in. Text Rusty a photo of the damage.",
    eyebrow: "Drywall repair · Ennis, MT",
    h1: "Drywall holes, cracks and water spots, fixed so you can't find them.",
    intro:
      "Doorknob holes, cracks over the doorframe, a ceiling stain from last winter's leak. Send Rusty a photo, close-up and from across the room, and say whether it needs painting after.",
    listTitle: "Drywall work Rusty takes on",
    listIntro: "From one patch to a whole room.",
    items: [
      "Holes of any size, patched and textured",
      "Cracks at corners, seams and over doors",
      "Water-stained or soft drywall replaced after a leak is fixed",
      "Nail pops and loose tape",
      "Matching existing wall texture",
      "Paint to finish, so the repair disappears",
    ],
    confirm: true,
    localTitle: "Why walls crack here",
    local: [
      "Big swings between dry winters and summer, plus houses that are still settling, open cracks at corners and over doors. A crack that comes back in the same place after patching may need more than mud and tape, and Rusty will tell you if he thinks so.",
      "A water stain means water got in somewhere first. Get the leak fixed before the drywall, or the stain comes back.",
    ],
    faqs: [
      {
        q: "Will the patch show?",
        a: "The goal is that it doesn't. Texture matching and paint are part of the job. Older paint can be hard to match exactly, so a whole wall sometimes gets repainted.",
      },
      {
        q: "Is a crack in the wall a sign of something serious?",
        a: "Most hairline cracks are normal movement. Cracks that are wide, growing or paired with sticking doors are worth showing to someone. Send Rusty a photo.",
      },
    ],
    photo: photo("Slot 18", "Drywall page: before and after", "Before and after of a drywall patch, same angle both times. Landscape.", "drywall-1.jpg"),
    related: [
      ["/repairs/interior-painting", "Interior painting"],
      ["/repairs", "Home repairs"],
      ["/remodels-carpentry/bathrooms", "Bathroom remodeling"],
    ],
    ctaTitle: "Got a hole or crack that needs fixing?",
    ctaText: "Text Rusty a close-up and a photo from across the room.",
  },
  {
    hub: "rentals-second-homes",
    slug: "second-home-maintenance",
    name: "Second-home maintenance",
    card: "A local carpenter who goes and looks while you're away.",
    metaTitle: "Second-Home Maintenance in Ennis & the Madison Valley",
    metaDescription:
      "Repairs and upkeep for second homes and cabins around Ennis, MT, for owners who live somewhere else. A local carpenter who can go look, fix it and send photos.",
    eyebrow: "Second homes · Madison Valley",
    h1: "Your place in the valley, looked after while you're away.",
    intro:
      "When you live somewhere else, every small problem at the cabin turns into a long-distance one. Rusty can be the local person who goes and looks, fixes what he can, and sends you photos.",
    listTitle: "How Rusty helps second-home owners",
    listIntro: "Tell him what you need: one-off fixes, or a list to work through each season.",
    items: [
      "Repairs when something breaks while you're away",
      "A punch list worked through before you arrive",
      "Doors, decks and trim checked after winter",
      "Photos of the finished work",
      "Help getting a place ready to rent or sell",
      "Small upgrades while the house is empty",
    ],
    confirm: true,
    localTitle: "Long winters, empty houses",
    local: [
      "Valley homes that sit empty through winter tend to show the same things in spring: doors that won't latch, trim that has moved, small leaks found late. Catching them in one visit is cheaper than three.",
      "Tell Rusty how he gets in, who else has a key, and whether a property manager is involved, so nobody turns up to the same job twice.",
    ],
    faqs: [
      {
        q: "Do I need to be there?",
        a: "No. Agree on access ahead of time, and Rusty will send photos so you can see the work.",
      },
      {
        q: "Can you work with my property manager?",
        a: "Yes. Many owners hand Rusty the manager's list. Say who to coordinate with.",
      },
      {
        q: "Do you check on the house regularly?",
        a: "Ask Rusty whether regular visits fit his schedule. Repairs and punch lists are the main work.",
      },
    ],
    photo: photo("Slot 25", "Second homes page: a valley cabin job", "A cabin or second home Rusty works on, outside, with the valley behind. Landscape.", "second-home-1.jpg"),
    related: [
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
      ["/repairs", "Home repairs"],
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
    ],
    ctaTitle: "Own a place here but live somewhere else?",
    ctaText: "Text Rusty the address, what needs doing and how he'd get in.",
  },
  {
    hub: "rentals-second-homes",
    slug: "vacation-rentals",
    name: "Repairs between rental guests",
    card: "Fixes between guests and the pre-season punch list.",
    metaTitle: "Vacation Rental Repairs in Ennis, MT",
    metaDescription:
      "Repairs for vacation rentals around Ennis and the Madison Valley: fixes between guests, turnover punch lists and pre-season work, with photos when it's done.",
    eyebrow: "Vacation rentals · Ennis, MT",
    h1: "Repairs between guests, so the next booking goes ahead.",
    intro:
      "A broken door, a hole in the wall, a loose railing, and the next guests arrive Friday. Text Rusty the address, what happened and when the next check-in is.",
    listTitle: "Rental work Rusty takes on",
    listIntro: "Urgent fixes and the list you've been saving for the off-season.",
    items: [
      "Damage repairs between guests",
      "Doors, hardware and screens that guests broke",
      "Drywall and paint touch-ups",
      "Deck boards, railings and steps",
      "Pre-season punch lists",
      "Photos for the owner or manager when it's done",
    ],
    confirm: true,
    localTitle: "Built around the fishing season",
    local: [
      "Valley rentals are busiest when the Madison River is fishing well and in the summer months, which leaves little room between bookings. Off-season is the time for the bigger list.",
      "Rusty can't promise to fit in every urgent job, so tell him the check-in date in your first text and he'll say straight away whether he can make it.",
    ],
    faqs: [
      {
        q: "Can you fix something before the next check-in?",
        a: "Text the address, a photo and the check-in date. Rusty will tell you right away whether he can get there in time.",
      },
      {
        q: "Do you send photos when it's done?",
        a: "Yes, so owners and managers can see the work without driving out.",
      },
    ],
    photo: photo("Slot 26", "Vacation rentals page: a turnover fix", "A repair at a rental, like a door, railing or wall, after it's done. Landscape.", "rental-repair-1.jpg"),
    related: [
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/repairs/drywall", "Drywall repair"],
      ["/repairs/interior-painting", "Interior painting"],
    ],
    ctaTitle: "Rental needs a fix before the next guests?",
    ctaText: "Text Rusty the address, a photo and the next check-in date.",
  },
];

export const subPagesFor = (hub: Hub) => subPages.filter((p) => p.hub === hub);
export const findSubPage = (hub: Hub, slug: string) => subPages.find((p) => p.hub === hub && p.slug === slug);

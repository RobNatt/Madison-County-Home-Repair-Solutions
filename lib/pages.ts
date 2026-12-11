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
import { withStandIn, type PhotoSlotData } from "./photos";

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
  /** Optional short section answering what searchers for this page want (added Dec 11 from Search Console). */
  extra?: { title: string; paras?: string[]; steps?: string[] };
  faqs: Faq[];
  photo: PhotoSlotData;
  /** Other pages to link to: [href, label]. */
  related: [string, string][];
  ctaTitle: string;
  ctaText: string;
};

const photo = (number: string, title: string, shoot: string, file: string): PhotoSlotData =>
  withStandIn({ number, title, shoot, file, ratio: "4/3", src: null, alt: "" });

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
    confirm: false,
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
    confirm: false,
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
    confirm: false,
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
    confirm: false,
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
    metaTitle: "Interior Painting in Ennis & Madison County, MT",
    metaDescription:
      "Interior painting in Ennis and Madison County, Montana: walls, ceilings, trim and cabinets, with drywall patching done first by carpenter Rusty Wiseman.",
    eyebrow: "Interior painting · Ennis, Madison County, Montana",
    h1: "Interior painting in Ennis, with the patching done first.",
    intro:
      "Rusty Wiseman paints rooms in homes, cabins and rentals in Ennis and across Madison County, Montana, from a single wall to a whole house. A good paint job is mostly the work before the paint: filling nail holes, fixing cracks and patching drywall so it disappears. Rusty does that part himself.",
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
    confirm: false,
    localTitle: "Painting around the seasons",
    local: [
      "Indoor painting works year-round, which makes it a good winter job when outside work stops. Cold, closed-up cabins need heat for a while before paint goes on, so plan for that if the place has been empty.",
      "For rentals, a quick repaint of the high-traffic walls between seasons keeps the place looking cared for in guest photos.",
    ],
    extra: {
      title: "How a painting job with Rusty goes",
      paras: [
        "Rusty has been a carpenter for more than 40 years and has lived in the Madison Valley for 35. In his words: \"A hole in drywall? I know how to fix that and make it look like it wasn't there.\" That's the part of a paint job most painters rush.",
      ],
      steps: [
        "Text a photo of each room, say whether ceilings, trim and doors are included, and give your town.",
        "Pick your colors, or send the paint codes or a photo of the old can label if you want a match.",
        "Rusty patches holes, cracks and water stains, then sands and primes the repairs.",
        "Walls, ceilings, trim, doors or cabinets get painted, whichever you asked for.",
        "If you're out of town, he sends photos of the finished rooms.",
      ],
    },
    faqs: [
      {
        q: "How is interior painting billed?",
        a: "By the hour, like the rest of Rusty's work. Ask for his hourly rate when you text, and send photos of each room so he can tell you how long he expects it to take.",
      },
      {
        q: "Which towns do you paint in?",
        a: "Ennis and towns across Madison County, Montana, including Cameron, Virginia City, Sheridan, Twin Bridges, Harrison and Norris, plus Big Sky.",
      },
      {
        q: "Do you paint trim, doors and cabinets too?",
        a: "Yes. Trim, doors and cabinets are part of the painting work, along with walls and ceilings.",
      },
      {
        q: "Do I need to pick the colors?",
        a: "Yes, or bring the paint codes from the last job. Rusty can match an existing color if you have the can or the code.",
      },
      {
        q: "Can you paint while the house is empty?",
        a: "Ask Rusty. For second homes, sort out access and heat ahead of time. He sends photos of the finished work so you can see it from wherever you are.",
      },
    ],
    photo: photo("Slot 16", "Interior painting page: finished room", "A room Rusty painted, with trim, in daylight. Landscape.", "interior-painting-1.jpg"),
    related: [
      ["/repairs/drywall", "Drywall repair"],
      ["/repairs/exterior-painting-staining", "Exterior painting & staining"],
      ["/rentals-second-homes/vacation-rentals", "Vacation rental maintenance"],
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
    confirm: false,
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
    confirm: false,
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
      ["/guides/winterize-montana-cabin", "Who can winterize my cabin in Madison County?"],
      ["/guides/hiring-from-out-of-state", "Guide: hiring help from out of state"],
    ],
    ctaTitle: "Own a place here but live somewhere else?",
    ctaText: "Text Rusty the address, what needs doing and how he'd get in.",
  },
  {
    hub: "rentals-second-homes",
    slug: "vacation-rentals",
    name: "Repairs between rental guests",
    card: "Fixes between guests and the pre-season punch list.",
    metaTitle: "Vacation Rental Maintenance & Repairs in Ennis, MT",
    metaDescription:
      "Vacation rental maintenance in Ennis and Madison County, Montana: repairs between guests, turnover punch lists and pre-season work, with photos when done.",
    eyebrow: "Vacation rental maintenance · Ennis, Montana",
    h1: "Vacation rental maintenance and repairs in Ennis, between guests.",
    intro:
      "Rusty Wiseman handles the repair and carpentry side of vacation rental maintenance in Ennis and across Madison County, Montana: fixes between guests, the pre-season punch list, and photos for the owner or manager when it's done. A broken door, a hole in the wall, a loose railing, and the next guests arrive Friday? Text Rusty the address, what happened and when the next check-in is.",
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
    confirm: false,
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
      {
        q: "Do you do regular maintenance visits for rentals?",
        a: "Ask Rusty whether regular visits fit his schedule. Repairs, punch lists and pre-season work are the main jobs.",
      },
      {
        q: "Can you take jobs from my property manager?",
        a: "Yes. Managers can text Rusty the repair list for each rental directly. Tell him who to coordinate with and who gets the invoice.",
      },
    ],
    photo: photo("Slot 26", "Vacation rentals page: a turnover fix", "A repair at a rental, like a door, railing or wall, after it's done. Landscape.", "rental-repair-1.jpg"),
    related: [
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/rentals-second-homes/property-managers", "For property managers"],
      ["/repairs/interior-painting", "Interior painting"],
    ],
    ctaTitle: "Rental needs a fix before the next guests?",
    ctaText: "Text Rusty the address, a photo and the next check-in date.",
  },
  // ---- Phase 2 (3 Dec 2026) ----
  {
    hub: "remodels-carpentry",
    slug: "basements-rooms",
    name: "Basements & room conversions",
    card: "Turn a basement, spare room or mudroom into something you use.",
    metaTitle: "Basement Finishing Services in Ennis, MT",
    metaDescription:
      "Basement finishing in Ennis and Madison County, Montana: framing, drywall, doors, trim, floors and paint to turn a basement into a room you use.",
    eyebrow: "Basement finishing · Ennis, Madison County, Montana",
    h1: "Basement finishing and room conversions in Ennis.",
    intro:
      "Rusty Wiseman finishes basements and converts spare rooms in Ennis and across Madison County, Montana: framing, drywall, doors, trim, floors and paint. The basement that's just storage, the spare room nobody sleeps in, the back entry that collects every boot in the house. Send Rusty photos of the space and what you'd use it for.",
    listTitle: "What a room conversion can include",
    listIntro: "The carpentry and finish work that turns a space into a room.",
    items: [
      "Framing new walls and closets",
      "Drywall, tape and finish",
      "Doors, trim and baseboard",
      "Flooring suited to a basement or mudroom",
      "Built-in storage and shelving",
      "Paint to finish",
    ],
    confirm: false,
    localTitle: "Before a basement gets finished",
    local: [
      "Basements in the valley can stay cool and damp, and some take water in a big spring melt. Finishing over a damp wall traps the problem, so moisture gets checked before any framing goes up.",
      "A converted room may need its own electrical or heating work from a licensed trade. Rusty will say up front which parts are his and which need someone else.",
    ],
    extra: {
      title: "How a basement gets finished",
      paras: ["The usual order of work, so you know what to expect and who does each part."],
      steps: [
        "Check for damp walls or signs of water before anything is built.",
        "Frame the walls, closets and any soffits.",
        "Licensed electrical, plumbing or heating work, by those trades, while the walls are open.",
        "Hang, tape and finish the drywall.",
        "Hang doors and fit trim and baseboard.",
        "Put down a floor that suits a basement, then paint.",
      ],
    },
    faqs: [
      {
        q: "Can a basement be finished in stages?",
        a: "Often, yes. Framing and drywall one area, then floors and trim later. Talk it through with Rusty when he sees the space.",
      },
      {
        q: "What should I send first?",
        a: "Photos of the space from each corner, the rough size, and what you want the room to be.",
      },
    ],
    photo: photo("Slot 12", "Basements page: a finished room", "A basement or room Rusty finished, wide shot. Landscape.", "room-conversion-1.jpg"),
    related: [
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
      ["/repairs/drywall", "Drywall repair"],
      ["/repairs/flooring", "Flooring installation & repair"],
    ],
    ctaTitle: "Got a room that isn't pulling its weight?",
    ctaText: "Text Rusty photos of the space and what you'd use it for.",
  },
  {
    hub: "remodels-carpentry",
    slug: "cabinets",
    name: "Cabinets",
    card: "Cabinets hung, adjusted, repaired or built to fit.",
    metaTitle: "Cabinet Installation & Repair in Ennis, MT",
    metaDescription:
      "Cabinet installation and repair in Ennis, MT: new cabinets hung level, sagging doors and drawers fixed, and cabinets built for awkward spaces.",
    eyebrow: "Cabinets · Ennis, MT",
    h1: "Cabinets hung level, fixed, or built for the space.",
    intro:
      "New boxed cabinets that need hanging, old ones with doors that won't close, or a corner where nothing off the shelf fits. Text Rusty photos and say which it is.",
    listTitle: "Cabinet work Rusty takes on",
    listIntro: "Kitchens, baths, laundry rooms and garages.",
    items: [
      "Installing new kitchen and bath cabinets",
      "Doors that sag, rub or won't stay shut",
      "Drawers that stick or fall off their slides",
      "New hinges, slides and hardware",
      "Cabinets built to fit an odd space",
      "Moving or adding a cabinet in an existing run",
    ],
    confirm: false,
    localTitle: "Cabinets in houses that move",
    local: [
      "Older valley homes and cabins often have floors and walls that aren't level, so a cabinet run gets shimmed and scribed to look straight even when the room isn't.",
      "Dry winter air shrinks wood doors and face frames. A door that rubs in July and gaps in January usually needs a hinge adjustment, not replacing.",
    ],
    faqs: [
      {
        q: "Can you install cabinets I bought myself?",
        a: "Ask Rusty when you text. Send the product name or a photo of the boxes and a photo of the room.",
      },
      {
        q: "Is it worth fixing old cabinets?",
        a: "Often. Solid old boxes with new hinges, slides and paint can outlast cheap new ones. Rusty will tell you what he thinks after seeing them.",
      },
    ],
    photo: photo("Slot 15", "Cabinets page: installed cabinets", "A cabinet run Rusty installed or built. Landscape, daylight.", "cabinets-1.jpg"),
    related: [
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
      ["/remodels-carpentry/bathrooms", "Bathroom remodeling"],
    ],
    ctaTitle: "Cabinets that need hanging or fixing?",
    ctaText: "Text Rusty a photo of the cabinets and the room.",
  },
  {
    hub: "repairs",
    slug: "flooring",
    name: "Flooring installation & repair",
    card: "Repairs, replacements and new floors.",
    metaTitle: "Flooring Installation & Repair in Ennis, MT",
    metaDescription:
      "Flooring installation and repair in Ennis, MT: damaged boards replaced, squeaks fixed, and new floors put down in homes, cabins and rentals.",
    eyebrow: "Flooring · Ennis, MT",
    h1: "Floors fixed, replaced or put down new.",
    intro:
      "A soft spot, a squeak, boards lifting after a leak, or a floor that's just worn out. Send Rusty a photo of the floor and the room, and say what's underneath if you know.",
    listTitle: "Flooring work Rusty takes on",
    listIntro: "Repairs and new floors.",
    items: [
      "Replacing damaged boards or planks",
      "Fixing squeaks and soft spots",
      "New floors after the old one comes up",
      "Transitions and thresholds between rooms",
      "Baseboard and trim after a new floor",
      "Subfloor repair where it's needed",
    ],
    confirm: false,
    localTitle: "Floors that see boots and snow",
    local: [
      "Entries and mudrooms in the valley take snow, mud and grit most of the year, so the floor there needs to handle water better than a bedroom floor does.",
      "Wood floors move with Montana's dry winters and damp springs. Leaving the right gap at the walls is what stops a new floor from buckling the first spring.",
    ],
    faqs: [
      {
        q: "Can you fix part of a floor without replacing it all?",
        a: "Often. Matching old flooring can be hard, so send a close-up and Rusty will tell you if a patch will blend in.",
      },
      {
        q: "Which floor is best for a cabin or mudroom?",
        a: "It depends on how the room is used, heated and how wet it gets. Ask Rusty when he sees the space.",
      },
    ],
    photo: photo("Slot 19", "Flooring page: a finished floor", "A floor Rusty put down or repaired, low angle, daylight. Landscape.", "flooring-1.jpg"),
    related: [
      ["/repairs/tile", "Tile & grout repair"],
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
      ["/remodels-carpentry/basements-rooms", "Basements & room conversions"],
    ],
    ctaTitle: "Floor that needs work?",
    ctaText: "Text Rusty a photo of the floor and the room.",
  },
  {
    hub: "repairs",
    slug: "tile",
    name: "Tile & grout repair",
    card: "Cracked tile, crumbling grout and new tile work.",
    metaTitle: "Tile & Grout Repair in Ennis, MT",
    metaDescription:
      "Tile and grout repair in Ennis, MT: cracked tiles replaced, grout redone, and new tile on floors, backsplashes and showers.",
    eyebrow: "Tile & grout · Ennis, MT",
    h1: "Cracked tile and tired grout, put right.",
    intro:
      "One cracked tile, grout that's crumbling or stained, or a backsplash you've wanted for years. Send Rusty a close-up and a photo of the whole area.",
    listTitle: "Tile work Rusty takes on",
    listIntro: "Repairs and new tile.",
    items: [
      "Replacing cracked or loose tiles",
      "Regrouting floors, walls and showers",
      "Recaulking tubs and showers",
      "New backsplashes",
      "Floor tile in baths, entries and kitchens",
      "Finding out why tile keeps cracking",
    ],
    confirm: false,
    localTitle: "Why tile cracks in the valley",
    local: [
      "Tile cracks when the floor under it flexes or moves. Older homes and cabins with springy floors crack tile over and over until the floor is stiffened.",
      "Spare tiles from the original job make a repair blend in. Check the garage or crawlspace before you text, and send a photo if you find a box.",
    ],
    faqs: [
      {
        q: "Should I regrout or retile?",
        a: "If the tiles are sound and only the grout is failing, regrouting is often enough. If tiles are loose or cracked across a whole area, the base may be the problem. Rusty will say which after a look.",
      },
      {
        q: "Can you match my old tile?",
        a: "Sometimes. Leftover tiles help the most. Otherwise Rusty will tell you how close a match is likely to be.",
      },
    ],
    photo: photo("Slot 20", "Tile page: before and after", "Before and after of a tile or grout repair, same angle. Landscape.", "tile-1.jpg"),
    related: [
      ["/remodels-carpentry/bathrooms", "Bathroom remodeling"],
      ["/repairs/flooring", "Flooring installation & repair"],
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
    ],
    ctaTitle: "Tile or grout that needs fixing?",
    ctaText: "Text Rusty a close-up and a photo of the whole area.",
  },
  {
    hub: "repairs",
    slug: "doors",
    name: "Door repair",
    card: "Doors that stick, sag, drag or won't latch.",
    metaTitle: "Door Repair & Installation in Ennis, MT",
    metaDescription:
      "Door repair in Ennis, MT: doors that stick, sag, drag or won't latch, adjusted or rehung, plus new interior and exterior doors installed.",
    eyebrow: "Door repair · Ennis, MT",
    h1: "Doors that stick, sag or won't latch.",
    intro:
      "Most door problems are small fixes: a loose hinge, a strike plate out of line, a door that swelled. Text Rusty a video of the door opening and closing, and he'll have a good idea before he comes out.",
    listTitle: "Door work Rusty takes on",
    listIntro: "Interior and exterior doors.",
    items: [
      "Doors that stick or rub at the top",
      "Sagging doors and loose hinges",
      "Latches and locks that won't catch",
      "Doors that drag on the floor",
      "New interior and exterior doors hung",
      "Weatherstrip and thresholds on drafty doors",
    ],
    confirm: false,
    localTitle: "Seasonal doors",
    local: [
      "Many valley doors stick in spring and fit fine by fall. Wood swells with moisture and shrinks in dry cold, and houses settle with frost. Adjusting a door is often better than planing it, because a planed door can gap in winter.",
      "A drafty exterior door costs heat all winter. New weatherstrip and a threshold adjustment are small jobs worth adding to a list.",
    ],
    faqs: [
      {
        q: "What should I send?",
        a: "A short video of the door opening and closing, and a photo of the latch side. That usually shows the problem.",
      },
      {
        q: "Is one sticking door worth a visit?",
        a: "Yes, or add it to a list of small jobs so it's done in one trip.",
      },
    ],
    photo: photo("Slot 21", "Doors page: a door job", "A door Rusty rehung or installed, with the trim. Portrait or landscape.", "door-1.jpg"),
    related: [
      ["/repairs/punch-lists", "Punch lists & small jobs"],
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
      ["/repairs", "Home repairs"],
    ],
    ctaTitle: "Door giving you trouble?",
    ctaText: "Text Rusty a short video of it opening and closing.",
  },
  {
    hub: "repairs",
    slug: "punch-lists",
    name: "Punch lists & small jobs",
    card: "A handful of small fixes, done in one visit.",
    metaTitle: "Handyman Punch Lists & Small Jobs in Ennis, MT",
    metaDescription:
      "Small jobs and punch lists in Ennis, MT: save up the little fixes around the house and get them done in one visit, billed by the hour.",
    eyebrow: "Punch lists · Ennis, MT",
    h1: "The list of small things, done in one visit.",
    intro:
      "A loose railing, two sticking doors, a towel bar, a patch by the light switch. None is worth a trip on its own; together they're a good morning's work. Text Rusty the list with a photo of each.",
    listTitle: "What goes on a typical list",
    listIntro: "Anything small. Mix and match.",
    items: [
      "Loose railings, towel bars and hooks",
      "Sticking doors and drawers",
      "Small drywall patches and touch-up paint",
      "Caulk around tubs, sinks and windows",
      "Trim and baseboard that's come loose",
      "Hanging shelves, mirrors and curtain rods",
      "Swapping a ceiling fan or light fixture",
      "Fixing a leaky faucet",
    ],
    confirm: false,
    localTitle: "Worth saving up",
    local: [
      "Out here a trip to the job is part of every visit, so one list done in a morning is better value than five separate calls. Keep a note on the fridge and text it when it's long enough.",
      "Before a sale, or before guests arrive at a rental, a punch list is the quickest way to make a place look cared for.",
    ],
    faqs: [
      {
        q: "How is a punch list billed?",
        a: "By the hour, like other repairs. Ask Rusty for his rate when you text.",
      },
      {
        q: "How do I send the list?",
        a: "A text with one line per job and a photo of each is perfect.",
      },
    ],
    photo: photo("Slot 23", "Punch lists page: small job", "Rusty fixing something small: a railing, a hinge, a patch. Landscape.", "punch-list-1.jpg"),
    related: [
      ["/repairs/doors", "Door repair"],
      ["/guides/handyman-cost-rural-montana", "Guide: what affects the cost"],
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
    ],
    ctaTitle: "Got a list going?",
    ctaText: "Text Rusty the list with a photo of each item.",
  },
  {
    hub: "rentals-second-homes",
    slug: "property-managers",
    name: "For property managers",
    card: "A carpenter you can hand the list to.",
    metaTitle: "Repairs for Property Managers in the Madison Valley",
    metaDescription:
      "Repairs and punch lists for property managers in Ennis and the Madison Valley: hand Rusty the list, get photos back when it's done.",
    eyebrow: "Property managers · Madison Valley",
    h1: "For managers who need a carpenter they can hand the list to.",
    intro:
      "If you look after cabins and rentals for owners who live elsewhere, Rusty can work through your repair lists and send photos back so you can report to the owner.",
    listTitle: "How Rusty works with managers",
    listIntro: "Set it up once, then text the jobs.",
    items: [
      "Punch lists from your inspections",
      "Repairs between guests",
      "Pre-season and end-of-season lists",
      "Photos of every finished job",
      "Access arranged through you, not the owner",
      "Invoices to you or the owner, set up once",
    ],
    confirm: false,
    localTitle: "Why one local carpenter helps",
    local: [
      "Managing homes for out-of-town owners means a lot of small repairs at short notice. One carpenter who already knows the properties saves you explaining access and quirks every time.",
      "Tell Rusty which properties you manage and how you want jobs sent, and he'll fit them into his schedule as best he can.",
    ],
    faqs: [
      {
        q: "Can I send several properties' lists at once?",
        a: "Yes. One text per property, with the address, the list and photos, keeps it clear.",
      },
      {
        q: "Who gets the invoice?",
        a: "Tell Rusty when you set things up, whether it goes to you or straight to the owner.",
      },
    ],
    photo: photo("Slot 29", "Property managers page: a rental job", "A rental property Rusty works on, outside or a finished repair. Landscape.", "manager-1.jpg"),
    related: [
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/repairs/punch-lists", "Punch lists & small jobs"],
    ],
    ctaTitle: "Managing homes in the valley?",
    ctaText: "Text Rusty how many properties you look after and how you'd like to send jobs.",
  },
  // ---- Phase 3 (3 Dec 2026): unlocked by Rusty's answers ----
  {
    hub: "repairs",
    slug: "exterior-painting-staining",
    name: "Exterior painting & staining",
    card: "Siding, trim, decks and doors, painted or stained before the weather gets to the wood.",
    metaTitle: "Exterior Painting & Staining in Ennis, MT",
    metaDescription:
      "Exterior painting and staining in Ennis and the Madison Valley: siding, trim, doors, decks and railings, with the rotten boards replaced first.",
    eyebrow: "Exterior painting & staining · Ennis, MT",
    h1: "Paint and stain that stands up to valley sun and snow.",
    intro:
      "High-country sun bleaches the south side of a house fast, and snow sits against the bottom boards half the year. Send Rusty photos of the worst walls and he'll tell you what needs paint, what needs stain, and what needs replacing first.",
    listTitle: "What an exterior job can include",
    listIntro: "Carpentry first, then the finish. Paint over rot just hides it for a season.",
    items: [
      "Scraping and prep on siding and trim",
      "Painting siding, fascia, trim and doors",
      "Staining wood siding, decks and railings",
      "Replacing rotten trim and siding boards before the finish goes on",
      "Caulking gaps around windows and doors",
      "Touch-ups on the side that takes the weather",
    ],
    confirm: false,
    localTitle: "Timing the work around a short season",
    local: [
      "Paint and stain need dry wood and mild nights to cure, so in the Madison Valley the window runs roughly late spring to early fall. Asking in winter or early spring is the easiest way to get on the list.",
      "The south and west walls usually fail first. If the budget only covers part of the house this year, those are the walls to do.",
    ],
    faqs: [
      {
        q: "Paint or stain?",
        a: "It depends on the wood and what's on it now. A surface that's been painted generally stays painted. Rusty will say which suits your siding when he sees it.",
      },
      {
        q: "Can you fix the rotten boards at the same time?",
        a: "Yes. Replacing bad trim and siding before the finish goes on is part of the job, not a separate trade.",
      },
    ],
    photo: photo("Slot 17", "Exterior page: painted or stained house", "A house or cabin Rusty painted or stained, shot from the yard in daylight. Landscape.", "exterior-1.jpg"),
    related: [
      ["/repairs/decks", "Deck repair & building"],
      ["/rentals-second-homes/log-homes", "Log home & cabin repair"],
      ["/repairs/interior-painting", "Interior painting"],
    ],
    ctaTitle: "Siding looking tired?",
    ctaText: "Text Rusty a photo of the worst wall and roughly how big the house is.",
  },
  {
    hub: "repairs",
    slug: "decks",
    name: "Deck repair & building",
    card: "Loose boards, wobbly railings, tired stain, or a new deck built from the ground up.",
    metaTitle: "Deck Repair & Deck Building in Ennis, MT",
    metaDescription:
      "Deck repair and deck building in Ennis and the Madison Valley: boards, stairs, railings, staining and new decks. Text Rusty Wiseman photos of your deck.",
    eyebrow: "Deck repair & building · Ennis, MT",
    h1: "Decks that are safe to stand on and good to look at.",
    intro:
      "A deck takes more weather than any other part of the house. Text Rusty photos of what's loose, soft or splitting, or a sketch of the deck you'd like built.",
    listTitle: "What deck work can include",
    listIntro: "Repairs, refinishing, or a new build.",
    items: [
      "Replacing cracked, cupped or soft deck boards",
      "Tightening or rebuilding railings",
      "Repairing or rebuilding deck stairs",
      "Checking the framing under the boards",
      "Cleaning and staining",
      "Building a new deck or extending an old one",
    ],
    confirm: false,
    localTitle: "Getting a deck done before the snow",
    local: [
      "Valley decks spend months under snow and the rest of the year in strong sun, so boards cup and fasteners work loose. Late summer and early fall are the busy months for deck work, so it pays to ask in spring.",
      "A new or bigger deck may need a building permit, depending on its size and height and where the property sits. Check with the county before work starts; Rusty can tell you what he'll need from you.",
    ],
    faqs: [
      {
        q: "Can you fix just the bad boards?",
        a: "Usually, yes, as long as the framing under them is sound. That gets checked when the boards come up.",
      },
      {
        q: "Do you build new decks?",
        a: "Yes. Send a photo of where it would go and the rough size you have in mind.",
      },
      {
        q: "When should I stain my deck?",
        a: "On dry wood in mild weather, which in the Madison Valley means late spring through early fall.",
      },
    ],
    photo: photo("Slot 22", "Decks page: a finished deck", "A deck Rusty built or repaired, shot from the yard. Landscape.", "deck-1.jpg"),
    related: [
      ["/repairs/exterior-painting-staining", "Exterior painting & staining"],
      ["/repairs/punch-lists", "Punch lists & small jobs"],
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
    ],
    ctaTitle: "Deck need some work?",
    ctaText: "Text Rusty a few photos, close up and from the yard.",
  },
  {
    hub: "repairs",
    slug: "water-damage",
    name: "After a leak: drywall, floors, trim",
    card: "Putting the walls, floors and trim back once the leak itself is fixed.",
    metaTitle: "Water Damage Repair in Ennis, MT: Drywall, Floors, Trim",
    metaDescription:
      "After a leak in Ennis or the Madison Valley: drywall, flooring, trim and paint put back once the plumber or roofer has fixed the source. Text Rusty photos.",
    eyebrow: "After a leak · Ennis, MT",
    h1: "The leak's fixed. Now the room needs putting back.",
    intro:
      "A burst pipe, a roof leak or an ice dam leaves stained ceilings, soft drywall and floors that lift. Once the source is fixed, text Rusty photos and he'll put the room back together.",
    listTitle: "What Rusty repairs after a leak",
    listIntro: "The finish work, once the water has stopped and things have dried.",
    items: [
      "Cutting out and replacing wet or stained drywall",
      "Ceiling patches after a roof or pipe leak",
      "Replacing damaged flooring and subfloor sections",
      "Trim, baseboard and door casing",
      "Paint to match the rest of the room",
      "Cabinet repairs under a leaking sink",
    ],
    confirm: false,
    localTitle: "Leaks in houses that sit empty",
    local: [
      "In a second home, a leak can run for days before anyone notices. If you find one, shut the water off, call a plumber or roofer for the source, and take photos before anything gets thrown out. Your insurer may want them.",
      "Rusty isn't a licensed plumber or roofer. He fixes what the water damaged, after the trade that fixes the source has been.",
    ],
    faqs: [
      {
        q: "Do you fix the leak itself?",
        a: "A dripping faucet, yes. A leak in a supply line, drain or roof goes to a licensed plumber or roofer. Rusty repairs the drywall, floors, trim and paint once the source has been fixed.",
      },
      {
        q: "How soon can the repairs start?",
        a: "Once the area is dry. Closing up wet framing or subfloor traps moisture, so drying comes first.",
      },
      {
        q: "Will you work with my insurance?",
        a: "Ask Rusty when you text. Photos of the damage before and after help with any claim.",
      },
    ],
    photo: photo("Slot 24", "Leak page: repaired ceiling or wall", "A ceiling or wall Rusty repaired after a leak, before and after if possible. Landscape.", "leak-repair-1.jpg"),
    related: [
      ["/repairs/drywall", "Drywall repair"],
      ["/repairs/flooring", "Flooring installation & repair"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
    ],
    ctaTitle: "Had a leak?",
    ctaText: "Text Rusty photos of the damage and whether the source has been fixed.",
  },
  {
    hub: "rentals-second-homes",
    slug: "cabin-open-close",
    name: "Cabin opening & winterizing",
    card: "Getting a cabin ready for the season, and closing it up properly when you leave.",
    metaTitle: "Cabin Opening & Winterizing in the Madison Valley, MT",
    metaDescription:
      "Seasonal cabin opening and closing in Ennis and the Madison Valley: doors, windows, weatherstrip, decks and a walk-through with photos. Text Rusty Wiseman.",
    eyebrow: "Cabin opening & winterizing · Madison Valley",
    h1: "Open it up in spring. Close it up right in fall.",
    intro:
      "A cabin that sits empty all winter needs a good close-up in fall and a careful look in spring. Rusty can do the walk-through, fix what he finds, and send you photos wherever you are.",
    listTitle: "What a seasonal visit can include",
    listIntro: "Agree the list once, and it's the same checklist each season.",
    items: [
      "A walk-through of the whole place, with photos",
      "Doors and windows latched, sealed and weatherstripped",
      "Gaps closed where mice get in",
      "Deck, steps and railings checked",
      "Small repairs fixed on the spot",
      "A list of anything that needs a plumber, roofer or propane supplier",
    ],
    confirm: false,
    localTitle: "Who does what",
    local: [
      "Draining water lines and adding antifreeze is plumbing, and the propane and furnace belong to your fuel supplier. Rusty handles the carpentry and the walk-through, and tells you plainly what to book with the other trades.",
      "Our guide, \"Who can winterize my cabin in Madison County, Montana?\", covers the whole job, including the parts that belong to other trades.",
    ],
    faqs: [
      {
        q: "Do I need to be there?",
        a: "No. Agree how Rusty gets in, and he'll send photos of what he found and what he fixed.",
      },
      {
        q: "Can you drain the water lines?",
        a: "Plumbing is a licensed trade, so ask a plumber to set that up. Rusty will say plainly when something belongs to them.",
      },
    ],
    photo: photo("Slot 27", "Cabin page: a closed-up cabin", "A cabin Rusty looks after, in fall or with snow. Landscape.", "cabin-season-1.jpg"),
    related: [
      ["/guides/winterize-montana-cabin", "Who can winterize my cabin in Madison County, Montana?"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/rentals-second-homes/log-homes", "Log home & cabin repair"],
    ],
    ctaTitle: "Leaving the cabin for winter?",
    ctaText: "Text Rusty the address and when you're leaving.",
  },
  {
    hub: "rentals-second-homes",
    slug: "log-homes",
    name: "Log home & cabin repair",
    card: "Chinking, staining and the carpentry that keeps log homes tight.",
    metaTitle: "Log Home Repair, Chinking & Staining in Montana",
    metaDescription:
      "Log home repair and restoration in Ennis and Madison County, Montana: chinking, log staining, sealing checks, and doors that stick as logs settle.",
    eyebrow: "Log home repair · Ennis, Madison County, Montana",
    h1: "Log home repair, chinking and staining in Montana's Madison Valley.",
    intro:
      "Rusty Wiseman repairs and restores log homes and cabins in Ennis and across Madison County, Montana: chinking, staining, sealing and the carpentry that keeps the doors and windows working. Logs dry, shrink and settle for years, and the sun works on them every day. Text Rusty photos of the walls, the chinking and any door or window that has started to bind.",
    listTitle: "What log home work can include",
    listIntro: "Keeping the logs sealed and the openings working.",
    items: [
      "Chinking and caulking between logs",
      "Cleaning and staining log walls",
      "Sealing checks and gaps that let in drafts or water",
      "Doors and windows that stick as the logs settle",
      "Replacing rotten trim and sill boards",
      "Porch and deck repairs on the cabin",
    ],
    confirm: false,
    localTitle: "Why valley log homes need looking after",
    local: [
      "Strong sun at altitude breaks down stain on the south and west walls first, and bare logs then take on water. Restaining before the wood goes gray is cheaper than repairing it after.",
      "As logs settle, the frames around doors and windows can bind. That's carpentry Rusty handles, so the openings work again without fighting the logs.",
    ],
    extra: {
      title: "What log home restoration usually involves",
      paras: [
        "Restoring a log home is mostly about keeping water out of the wood. The order matters, because new stain or chinking over dirty, gray or wet logs doesn't last.",
      ],
      steps: [
        "Walk the outside and note the walls that are gray, peeling or soft, usually the south and west sides first.",
        "Clean the logs so the new finish has bare, sound wood to bond to.",
        "Seal the checks (cracks along the logs) that face up and can hold water.",
        "Redo the chinking or caulk between logs where it has pulled away or cracked.",
        "Stain the logs, starting with the walls that take the most sun.",
        "Fix the doors, windows, trim and sill boards that the settling or the weather got to.",
      ],
    },
    faqs: [
      {
        q: "Do you do log home chinking?",
        a: "Yes. Chinking and caulking between logs is part of Rusty's log home work, along with staining and sealing checks. Send a close-up of the gaps and a photo of the whole wall.",
      },
      {
        q: "Where do you work on log homes?",
        a: "Rusty is based in Ennis and works on log homes and cabins across Madison County, Montana, and in Big Sky. For new work he also drives to West Yellowstone and Bozeman.",
      },
      {
        q: "How often should a log home be restained?",
        a: "It varies with the stain, the exposure and the weather. The sunny walls usually need it first. Rusty can look and tell you which walls are due.",
      },
      {
        q: "My door sticks more every year. Why?",
        a: "Logs keep settling, and the frame gets squeezed. Adjusting or reframing the opening is a common log home repair.",
      },
    ],
    photo: photo("Slot 28", "Log home page: restained or rechinked cabin", "A log home Rusty stained or rechinked, close-up of the logs and a wide shot. Landscape.", "log-home-1.jpg"),
    related: [
      ["/repairs/exterior-painting-staining", "Exterior painting & staining"],
      ["/repairs/doors", "Door repair"],
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
    ],
    ctaTitle: "Got a log home that needs attention?",
    ctaText: "Text Rusty photos of the sunniest wall and any door that sticks.",
  },
];

export const subPagesFor = (hub: Hub) => subPages.filter((p) => p.hub === hub);
export const findSubPage = (hub: Hub, slug: string) => subPages.find((p) => p.hub === hub && p.slug === slug);

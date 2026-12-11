/**
 * Town pages (plan #30–37). Rusty confirmed on Dec 3 that he has done jobs in every town here.
 *
 * Rules: each page is written for its own place (no swapped-name copies), general local
 * facts only, no prices or promises. West Yellowstone and Bozeman are towns he'll drive to
 * but hasn't worked in yet, so they get no page (see site.driveTo).
 * Plan: https://claude.ai/artifact/SCv4iqymvjS2ptdM41z2aY
 */
import type { Faq } from "./pages";

export type Town = {
  slug: string;
  /** Short name for links. */
  name: string;
  /** Towns from site.towns this page covers (for the service-area list). */
  covers: string[];
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  placeTitle: string;
  place: string[];
  jobsTitle: string;
  jobs: string[];
  faqs: Faq[];
  related: [string, string][];
  nearby: string[];
};

export const townPages: Town[] = [
  {
    slug: "virginia-city",
    name: "Virginia City & Nevada City",
    covers: ["Virginia City", "Nevada City"],
    metaTitle: "Handyman in Virginia City & Nevada City, MT",
    metaDescription:
      "Handyman and carpenter for Virginia City and Nevada City, MT: repairs and carpentry for old homes, cabins and rentals in Alder Gulch. Text Rusty.",
    eyebrow: "Virginia City & Nevada City, MT",
    h1: "Repairs and carpentry for Virginia City's old houses.",
    intro:
      "Virginia City is over the hill from Ennis, and a lot of what's there was built a long time ago. Rusty works on homes, cabins and rentals in Virginia City and Nevada City. Text him photos of the job.",
    placeTitle: "Working on buildings with history",
    place: [
      "Virginia City and Nevada City grew up around the 1863 Alder Gulch gold strike, and the two towns are a National Historic Landmark district. Many homes are old, with floors that slope, walls that aren't square and trim you can't buy anymore.",
      "If your building is in the historic district, check what can change on the outside before work starts. Inside, the job is usually about matching what's there: patching plaster and drywall, fitting trim to crooked openings, and making old doors close again.",
    ],
    jobsTitle: "Jobs Rusty takes on around Alder Gulch",
    jobs: [
      "Doors and windows that stick in old frames",
      "Trim and casing matched to an older house",
      "Drywall and plaster patches",
      "Floor repairs where boards have worn or gone soft",
      "Porch, step and deck repairs",
      "Getting summer rentals ready for the season",
    ],
    faqs: [
      {
        q: "Does Rusty work in Virginia City?",
        a: "Yes. He's based in Ennis and has done jobs in Virginia City and Nevada City. Text him photos and the address.",
      },
      {
        q: "Can you work on a historic building?",
        a: "Yes, inside and out. For outside changes in the historic district, check the rules first so the work is approved before it starts.",
      },
    ],
    related: [
      ["/repairs/doors", "Door repair"],
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
    ],
    nearby: ["alder-laurin", "cameron-mcallister", "sheridan"],
  },
  {
    slug: "cameron-mcallister",
    name: "Cameron & McAllister",
    covers: ["Cameron", "McAllister"],
    metaTitle: "Handyman in Cameron & McAllister, MT",
    metaDescription:
      "Handyman and carpenter for Cameron and McAllister, MT, up and down the Madison Valley from Ennis: repairs, remodels, decks and cabin work. Text Rusty Wiseman.",
    eyebrow: "Cameron & McAllister, MT",
    h1: "Up and down the valley from Ennis.",
    intro:
      "McAllister sits north of Ennis toward the lake, and Cameron is south along the river toward the upper Madison. Rusty works in both, on ranch houses, newer homes and fishing cabins alike.",
    placeTitle: "Homes spread out along the river",
    place: [
      "Out here houses are spread across ranch land and river frontage, often a long gravel drive from the highway. That's why one visit for a list of jobs makes more sense than a trip for each one.",
      "Plenty of places along the river are fishing cabins and second homes that sit empty part of the year. Rusty can check on them, fix what he finds and send photos to the owner.",
    ],
    jobsTitle: "Jobs Rusty takes on around Cameron and McAllister",
    jobs: [
      "Deck and porch repairs",
      "Exterior paint and stain",
      "Kitchen and bath updates",
      "Seasonal cabin opening and closing",
      "Doors, windows and weatherstrip",
      "Punch lists for homes being bought or sold",
    ],
    faqs: [
      {
        q: "Does Rusty come out to Cameron?",
        a: "Yes. Cameron and McAllister are both regular ground for him. Text the address and a photo of the job.",
      },
      {
        q: "I'm not home much. Can you still do the work?",
        a: "Yes. Agree how Rusty gets in, and he'll send photos when the job's done.",
      },
    ],
    related: [
      ["/repairs/decks", "Deck repair & building"],
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
      ["/repairs/punch-lists", "Punch lists & small jobs"],
    ],
    nearby: ["ennis-lake", "virginia-city", "harrison-pony-norris"],
  },
  {
    slug: "ennis-lake",
    name: "Jeffers & the Ennis Lake area",
    covers: ["Jeffers"],
    metaTitle: "Handyman for Jeffers & Ennis Lake Cabins, MT",
    metaDescription:
      "Handyman and carpenter for Jeffers and the cabins and homes around Ennis Lake, MT: decks, exterior stain and seasonal cabin care. Text Rusty.",
    eyebrow: "Jeffers & Ennis Lake, MT",
    h1: "Cabins and homes around Jeffers and Ennis Lake.",
    intro:
      "Jeffers sits across the river from Ennis under the Madison Range, and Ennis Lake is just north. A lot of the places out here are cabins and second homes. Rusty works on them year-round.",
    placeTitle: "Wind, sun and a lot of empty winters",
    place: [
      "Around the lake, homes take the full force of the valley wind and the afternoon sun, so siding, decks and stain wear faster on the exposed side.",
      "Many owners are only here in summer. The useful jobs are the ones that keep a place sound while it's empty: weatherstrip, sealed gaps, solid decks and a look after a big storm.",
    ],
    jobsTitle: "Jobs Rusty takes on around Jeffers and the lake",
    jobs: [
      "Deck boards, stairs and railings",
      "Staining log and wood siding",
      "Closing up cabins for winter, opening them in spring",
      "Repairs between rental guests",
      "Drywall and trim after a leak",
      "Interior paint and small remodels",
    ],
    faqs: [
      {
        q: "Do you work on lake cabins?",
        a: "Yes. Cabins around Ennis Lake and in Jeffers are a big part of Rusty's work. Text the address and what needs doing.",
      },
      {
        q: "Can you check on my cabin after a storm?",
        a: "Ask Rusty when you text. Agree how he gets in, and he can look the place over and send photos.",
      },
    ],
    related: [
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/rentals-second-homes/log-homes", "Log home & cabin repair"],
      ["/repairs/exterior-painting-staining", "Exterior painting & staining"],
    ],
    nearby: ["cameron-mcallister", "harrison-pony-norris", "big-sky"],
  },
  {
    slug: "harrison-pony-norris",
    name: "Harrison, Pony & Norris",
    covers: ["Harrison", "Pony", "Norris"],
    metaTitle: "Handyman in Harrison, Pony & Norris, MT",
    metaDescription:
      "Handyman and carpenter for Harrison, Pony and Norris, MT, at the north end of Madison County: repairs, remodels and old-house carpentry. Text Rusty Wiseman.",
    eyebrow: "Harrison, Pony & Norris, MT",
    h1: "The north end of the county.",
    intro:
      "North of Ennis, past the lake, the road runs to Norris, Harrison and up to Pony at the foot of the Tobacco Roots. Rusty has worked all three. Text him photos and the address.",
    placeTitle: "Old mining houses and ranch homes",
    place: [
      "Pony started as a gold-mining town, and some of its houses are well over a hundred years old. Harrison and Norris are ranch country, with farmhouses, shops and newer homes mixed in.",
      "Older houses up here often need carpentry that fits what's already there: trim cut to crooked openings, floors leveled, doors rehung in frames that have moved.",
    ],
    jobsTitle: "Jobs Rusty takes on at the north end",
    jobs: [
      "Old-house repairs: floors, trim, doors",
      "Kitchen and bathroom remodels",
      "Basements and room conversions",
      "Cabinets installed or repaired",
      "Flooring and tile",
      "Exterior paint and siding repairs",
    ],
    faqs: [
      {
        q: "Is Pony too far out?",
        a: "No. Rusty has done jobs in Pony, Harrison and Norris. Saving several jobs for one visit helps on the longer drives.",
      },
      {
        q: "Can you work on a really old house?",
        a: "Yes. Matching old trim and fitting new work to walls that aren't square is everyday carpentry for Rusty.",
      },
    ],
    related: [
      ["/remodels-carpentry/kitchens", "Kitchen remodeling"],
      ["/remodels-carpentry/basements-rooms", "Basements & room conversions"],
      ["/remodels-carpentry/finish-carpentry", "Finish carpentry & trim"],
    ],
    nearby: ["ennis-lake", "cameron-mcallister", "twin-bridges"],
  },
  {
    slug: "sheridan",
    name: "Sheridan",
    covers: ["Sheridan"],
    metaTitle: "Handyman in Sheridan, MT: Ruby Valley Repairs",
    metaDescription:
      "Handyman and carpenter for Sheridan, Montana and the Ruby Valley in Madison County: repairs, cabinets, floors, paint, decks and punch lists. Text Rusty.",
    eyebrow: "Sheridan, Madison County, Montana · Ruby Valley",
    h1: "Handyman and carpenter for Sheridan and the Ruby Valley.",
    intro:
      "Rusty Wiseman is a handyman and carpenter based in Ennis who takes jobs in Sheridan, Montana and around the Ruby Valley, in the same Madison County. He has done jobs here before. Sheridan sits between the Tobacco Roots and the Ruby Range. Text Rusty photos of the job and he'll tell you if it's one he can take on.",
    placeTitle: "Town homes and ranch houses",
    place: [
      "In Sheridan you'll find older homes on the town streets and ranch houses out in the valley. Plenty have been added on to over the years, which is where floors, rooflines and trim stop lining up.",
      "It's a fair drive from Ennis, so the best jobs to send are the ones that can be done in a visit or two: a list of repairs, a room to paint, a floor or a set of cabinets.",
      "Rusty has been a carpenter for more than 40 years, much of it on big custom homes, and has lived in the Madison Valley for 35. These days he's glad to take the small jobs most contractors won't drive out for, and he does the work himself. Billing is by the hour, so a well-planned list gets the most out of each trip over to the Ruby Valley.",
    ],
    jobsTitle: "Jobs Rusty takes on in Sheridan",
    jobs: [
      "Cabinet installation and repair",
      "Flooring and tile",
      "Interior painting and drywall",
      "Bathroom updates",
      "Doors and trim",
      "Decks, porches and railings",
      "Exterior painting and staining",
      "Small fixes like a ceiling fan swap or a leaky faucet",
      "Punch lists before a sale",
    ],
    faqs: [
      {
        q: "Does Rusty work in Sheridan?",
        a: "Yes. Sheridan and the rest of the Ruby Valley are part of his area, and he has done jobs here. Text the job and address.",
      },
      {
        q: "How do I make the most of a visit?",
        a: "Save up a list. One visit for several jobs beats several visits for one each.",
      },
      {
        q: "How is a job in Sheridan billed?",
        a: "By the hour, the same as in Ennis. Ask Rusty for his hourly rate when you text.",
      },
      {
        q: "What should I send in my first text?",
        a: "A photo of the problem, one from a few steps back, your address in or around Sheridan, and how soon you need it done.",
      },
      {
        q: "Do you do plumbing or electrical work?",
        a: "Small fixes, yes, like swapping a ceiling fan or fixing a leaky faucet. Rusty isn't a licensed plumber or electrician, so bigger work in those trades goes to someone who is. He'll say which is which before any work starts.",
      },
      {
        q: "When can I reach Rusty?",
        a: "Calls and texts 8am to 7pm, 7 days a week. Texting with a photo is the easiest way.",
      },
    ],
    related: [
      ["/remodels-carpentry/cabinets", "Cabinets"],
      ["/repairs/flooring", "Flooring installation & repair"],
      ["/repairs/interior-painting", "Interior painting"],
      ["/repairs/punch-lists", "Punch lists & small jobs"],
    ],
    nearby: ["alder-laurin", "twin-bridges", "virginia-city"],
  },
  {
    slug: "twin-bridges",
    name: "Twin Bridges",
    covers: ["Twin Bridges"],
    metaTitle: "Handyman in Twin Bridges, MT",
    metaDescription:
      "Handyman and carpenter for Twin Bridges, MT, where the Ruby, Beaverhead and Big Hole meet: repairs, remodels, decks and fishing-cabin upkeep. Text Rusty.",
    eyebrow: "Twin Bridges, MT",
    h1: "Repairs and remodels in Twin Bridges.",
    intro:
      "Twin Bridges sits where the Ruby, the Beaverhead and the Big Hole come together to make the Jefferson. Rusty works here on homes, fishing cabins and rentals. Text him photos of the job.",
    placeTitle: "A river town at the end of the valley",
    place: [
      "Being a fishing town, Twin Bridges has a share of cabins and rentals that get heavy use in summer and sit quiet in winter. Those need quick fixes between guests and a proper close-up in fall.",
      "Homes along the rivers deal with damp ground and spring high water, so floors, lower siding and decks get a closer look than they would up on a bench.",
    ],
    jobsTitle: "Jobs Rusty takes on in Twin Bridges",
    jobs: [
      "Repairs between rental guests",
      "Decks, stairs and railings",
      "Siding and trim repairs, paint and stain",
      "Flooring and subfloor repairs",
      "Kitchen and bath updates",
      "Seasonal cabin opening and closing",
    ],
    faqs: [
      {
        q: "Does Rusty come to Twin Bridges?",
        a: "Yes. It's at the far end of his area, so a list of jobs for one visit works best.",
      },
      {
        q: "Can you help with my fishing rental?",
        a: "Yes. Send the address, a photo and the next check-in date.",
      },
    ],
    related: [
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
      ["/repairs/decks", "Deck repair & building"],
      ["/rentals-second-homes/property-managers", "For property managers"],
    ],
    nearby: ["sheridan", "alder-laurin", "harrison-pony-norris"],
  },
  {
    slug: "alder-laurin",
    name: "Alder & Laurin",
    covers: ["Alder", "Laurin"],
    metaTitle: "Handyman in Alder & Laurin, MT",
    metaDescription:
      "Handyman and carpenter for Alder and Laurin, MT, between Virginia City and Sheridan in the Ruby Valley: repairs, cabins, decks and remodels. Text Rusty Wiseman.",
    eyebrow: "Alder & Laurin, MT · Ruby Valley",
    h1: "Alder, Laurin and the bottom of the gulch.",
    intro:
      "Alder sits where Alder Gulch opens into the Ruby Valley, with Laurin a few miles on toward Sheridan. Rusty works on homes and cabins in both. Text him photos and the address.",
    placeTitle: "Cabins, ranch homes and the Ruby",
    place: [
      "Between the river, the reservoir to the south and the hills on either side, a lot of places here are cabins and seasonal homes, mixed in with ranch houses that have been lived in for generations.",
      "Places that sit empty in winter tend to need the same things in spring: sticking doors, weatherstrip, mouse damage, and a deck that's loosened up under the snow.",
    ],
    jobsTitle: "Jobs Rusty takes on around Alder and Laurin",
    jobs: [
      "Opening cabins in spring, closing them in fall",
      "Log home chinking and stain",
      "Deck and porch repairs",
      "Doors and windows that stick",
      "Drywall and paint",
      "Small remodels",
    ],
    faqs: [
      {
        q: "Does Rusty work in Alder?",
        a: "Yes. Alder and Laurin are on his way to the Ruby Valley from Ennis. Text the job and address.",
      },
      {
        q: "Can you look after a cabin I only use in summer?",
        a: "Yes. A visit to close it up in fall and open it in spring is a common job here.",
      },
    ],
    related: [
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
      ["/rentals-second-homes/log-homes", "Log home & cabin repair"],
      ["/repairs/doors", "Door repair"],
    ],
    nearby: ["virginia-city", "sheridan", "twin-bridges"],
  },
  {
    slug: "big-sky",
    name: "Big Sky",
    covers: ["Big Sky"],
    metaTitle: "Handyman & Carpenter in Big Sky, MT",
    metaDescription:
      "Handyman and carpenter for Big Sky, MT homes, including work at the Yellowstone Club: finish carpentry, repairs, paint and seasonal upkeep. Text Rusty.",
    eyebrow: "Big Sky, MT",
    h1: "Carpentry and repairs for Big Sky homes.",
    intro:
      "Rusty spent years working on homes at the Yellowstone Club, and takes jobs across Big Sky. If you own a place on the mountain and need a carpenter who'll take care of it like it's lived in, text him.",
    placeTitle: "Second homes that need someone local",
    place: [
      "Most homes in Big Sky are second homes, and owners are often a long way off when something needs doing. The work is finish-level carpentry, repairs between visits and a careful eye on a house that sits empty for weeks.",
      "Part of Big Sky, including the mountain side and the Yellowstone Club, sits in Madison County. Rusty is based on the other side of the range in Ennis, so jobs here are best planned ahead and grouped into a visit.",
    ],
    jobsTitle: "Jobs Rusty takes on in Big Sky",
    jobs: [
      "Finish carpentry, trim and built-ins",
      "Interior paint and drywall repairs",
      "Repairs between owner or rental stays",
      "Log and timber exterior stain",
      "Decks and railings",
      "Punch lists for property managers",
    ],
    faqs: [
      {
        q: "Does Rusty work in Big Sky?",
        a: "Yes, including homes at the Yellowstone Club. Text what needs doing, the address and when you need it.",
      },
      {
        q: "Do you work with property managers?",
        a: "Yes. Rusty works with a property manager now and is happy to work with more.",
      },
    ],
    related: [
      ["/rentals-second-homes/property-managers", "For property managers"],
      ["/remodels-carpentry/custom-carpentry", "Custom carpentry & built-ins"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
    ],
    nearby: ["ennis-lake", "cameron-mcallister"],
  },
];

export const findTown = (slug: string) => townPages.find((t) => t.slug === slug);

/** Town name in site.towns → its page, if it has one. */
export const townHref = (town: string) => {
  const t = townPages.find((p) => p.covers.includes(town));
  return t ? `/service-area/${t.slug}` : null;
};

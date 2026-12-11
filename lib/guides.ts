/**
 * Guides: plain-English answers for homeowners and out-of-town owners.
 *
 * Rules: general advice only, no prices, no promises, and anything that's another
 * trade's job (plumbing, electrical, roofing, propane) says so. Each guide links to the
 * service pages it relates to. Plan: https://claude.ai/artifact/SCv4iqymvjS2ptdM41z2aY
 */
import type { Faq } from "./pages";
import { site } from "./site";

export type GuideSection = { h: string; paras?: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** ISO date, shown as "Updated". */
  updated: string;
  summary: string;
  /** Optional 2-3 sentence direct answer shown right under the H1 (answer-first pages). */
  answer?: string;
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];
  related: [string, string][];
};

export const guides: Guide[] = [
  {
    // Answer-first page (Dec 11): the question AI tools were asked, answered in the first lines.
    slug: "winterize-montana-cabin",
    title: "Who can winterize my cabin in Madison County, Montana?",
    metaTitle: "Who Can Winterize My Cabin in Madison County, MT?",
    metaDescription:
      "Cabin winterization in Madison County, Montana takes a plumber, your propane supplier and a carpenter. Who does what, plus a checklist for owners.",
    updated: "2026-12-11",
    summary: "Who does what when a cabin in Madison County gets closed up for winter, plus the full checklist.",
    answer:
      `Winterizing a cabin in Madison County, Montana usually takes three people: a licensed plumber to drain the water lines and add antifreeze, your propane or fuel supplier for the heat, and a carpenter or handyman to close up the doors, windows, gaps and deck. Rusty Wiseman of Madison County Home Repair Solutions, based in Ennis, does the carpentry side and a walk-through with photos, and tells you plainly what to book with the other trades. Text him the address and when you're leaving at ${site.phone.display}.`,
    intro:
      "Winter in the Madison Valley is long, and an empty house has nobody to notice a problem until spring. Below is who does each part of the job, how Rusty helps owners who live elsewhere, and the checklist to work through before you leave.",
    sections: [
      {
        h: "Who does what when you winterize a cabin",
        list: [
          "Plumber: drains the water lines, adds antifreeze to traps, or sets the house up to stay heated",
          "Propane or fuel supplier: deliveries and the furnace while you're away",
          "Carpenter or handyman: doors, windows, weatherstrip, gaps where mice get in, deck, steps and railings, and small repairs",
          "Roofer: anything on the roof that looked wrong last winter",
          "Someone nearby with a key: checks the house after a big storm or a cold snap",
        ],
      },
      {
        h: "Winterizing with Rusty in Madison County, Montana",
        paras: [
          "Rusty works on cabins and second homes in Ennis, Cameron, McAllister, Jeffers, Virginia City, Nevada City, Alder, Laurin, Sheridan, Twin Bridges, Harrison, Pony, Norris and Big Sky. Most of his jobs are for second-home owners who can't be here, so you don't need to be there: agree how he gets in, and he'll send photos of what he found and what he fixed.",
          "A fall visit can include a walk-through of the whole place with photos, doors and windows latched, sealed and weatherstripped, gaps closed where mice get in, the deck, steps and railings checked, small repairs fixed on the spot, and a list of anything that needs a plumber, roofer or propane supplier. He bills by the hour and takes calls and texts 8am to 7pm, 7 days a week.",
        ],
      },
      {
        h: "Water first",
        paras: [
          "Frozen pipes cause the worst surprises in empty cabins. Decide whether the house will be heated all winter or fully drained, and have a plumber set it up the way you choose if you're not sure how.",
        ],
        list: [
          "Know where the main water shut-off is, and label it",
          "Disconnect and store garden hoses",
          "Have a plumber drain lines and add antifreeze to traps if the house won't be heated",
          "Leave cabinet doors under sinks open if the heat stays on",
        ],
      },
      {
        h: "Heat and power",
        list: [
          "Agree with your propane or fuel supplier on deliveries while you're away",
          "Set the thermostat to the level your plumber or supplier recommends",
          "Consider a temperature alert that texts you if the house gets cold",
          "Unplug what doesn't need to run",
        ],
      },
      {
        h: "Doors, windows and gaps",
        paras: [
          "Drafty doors and windows waste heat all winter, and small gaps let mice in. This part is carpentry, and it's easier to fix in fall than after a winter of damage.",
        ],
        list: [
          "Check weatherstrip on exterior doors and replace what's flattened or torn",
          "Make sure doors latch and lock properly",
          "Close gaps where pipes and wires enter the house",
          "Check window latches and screens",
        ],
      },
      {
        h: "Outside",
        list: [
          "Clear gutters and downspouts",
          "Look over decks, steps and railings for loose boards before snow hides them",
          "Have a roofer check anything that looked wrong last winter",
          "Arrange snow plowing if you or anyone else needs to get in",
        ],
      },
      {
        h: "Someone who checks",
        paras: [
          "The most useful thing on this list is a person nearby with a key who will look at the house after a big storm or a cold snap. Write down who that is, how they get in, and who they call if something's wrong.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who can winterize my cabin in Madison County, Montana?",
        a: "A licensed plumber drains the water lines, your propane or fuel supplier looks after the heat, and a carpenter or handyman closes up the doors, windows, gaps and deck. Rusty Wiseman in Ennis does the carpenter's part and a walk-through with photos, and tells you what to book with the other trades.",
      },
      {
        q: "Can Rusty winterize the plumbing?",
        a: "Draining water lines and adding antifreeze is plumbing, a licensed trade, so ask a plumber to set that up. Rusty will say plainly when something belongs to them.",
      },
      {
        q: "Do I need to be there when my cabin is closed up?",
        a: "No. Agree how Rusty gets in, and he'll send photos of what he found and what he fixed.",
      },
      {
        q: "Should I leave the heat on or drain the cabin?",
        a: "Both work if done properly. A heated house needs reliable fuel and someone to notice if the heat fails; a drained house needs every line emptied. Ask a plumber which suits your place.",
      },
      {
        q: "Which towns does Rusty cover for cabin winterizing?",
        a: "Ennis and the towns of Madison County, Montana, including Cameron, McAllister, Virginia City, Alder, Sheridan, Twin Bridges, Harrison, Pony and Norris, plus Big Sky.",
      },
      {
        q: "How do I book a fall visit?",
        a: `Text Rusty the address, how he gets in and the date you're leaving, at ${site.phone.display}.`,
      },
    ],
    related: [
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/repairs/doors", "Door repair"],
    ],
  },
  {
    slug: "handyman-cost-rural-montana",
    title: "What affects the cost of handyman work in rural Montana",
    metaTitle: "What Affects Handyman Costs in Rural Montana",
    metaDescription:
      "Why handyman and carpentry costs vary in rural Montana, and simple ways to keep a job's cost down: batch small jobs, send photos first, plan materials.",
    updated: "2026-12-03",
    summary: "The things that make a job cost more or less, and how to keep it down.",
    intro:
      "Rusty bills by the hour, so the cost of a job comes down to how long it takes. In a rural county, a few things change that more than people expect. Here's what they are, and what you can do about each.",
    sections: [
      {
        h: "Trips",
        paras: [
          "Every visit means a drive, and in Madison County that can be a long one. Two trips for one job cost more than one trip for two jobs.",
        ],
        list: ["Save small jobs up into one list", "Have the area clear and ready when Rusty arrives"],
      },
      {
        h: "Materials",
        paras: [
          "Some materials are on the shelf in Ennis; others come from Bozeman or have to be ordered. A job that stalls while waiting for a part means another trip.",
        ],
        list: [
          "Pick finishes, tile and hardware before work starts",
          "Ask whether materials should be ordered ahead",
        ],
      },
      {
        h: "What's behind the wall",
        paras: [
          "Older homes and cabins hide surprises: rot under a soft floor, old wiring behind drywall, framing that isn't square. Some jobs can't be priced exactly until they're opened up. The honest answer is to talk through what might be found before work starts.",
        ],
      },
      {
        h: "Photos up front",
        paras: [
          "Good photos let Rusty bring the right tools and materials the first time. A close-up of the problem and a wide shot of the room take a minute and can save a trip.",
        ],
      },
      {
        h: "Timing",
        paras: [
          "Outdoor work has a short season here. Asking early for deck and exterior work, and saving indoor jobs for winter, makes it easier to get on the schedule when you want.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will Rusty give me a price before starting?",
        a: "He bills by the hour. Ask for his hourly rate when you text, and talk through how long he expects the job to take.",
      },
      {
        q: "What's the cheapest way to get small jobs done?",
        a: "Batch them. One visit for a list of small jobs costs less than several visits for one job each.",
      },
    ],
    related: [
      ["/repairs/punch-lists", "Punch lists & small jobs"],
      ["/repairs", "Home repairs"],
      ["/faq", "Common questions"],
    ],
  },
  {
    slug: "hiring-from-out-of-state",
    title: "Hiring a contractor in the Madison Valley when you live out of state",
    metaTitle: "Hiring a Contractor in Montana When You Live Out of State",
    metaDescription:
      "How out-of-state owners of Madison Valley cabins and second homes can hire and work with a local contractor: checks to make, access, photos and clear lists.",
    updated: "2026-12-03",
    summary: "How to hire, brief and keep track of local help when you can't be there.",
    intro:
      "Owning a place in the valley from far away means trusting someone local with it. These are the steps that make that work, whoever you hire.",
    sections: [
      {
        h: "Check who you're hiring",
        list: [
          "Look the business up in the Montana Department of Labor & Industry's public construction contractor search",
          "Ask for proof of insurance",
          "Ask for photos of similar jobs they've done",
          "Ask a neighbor or your property manager who they use",
        ],
      },
      {
        h: "Agree on the job in writing",
        paras: [
          "A text thread works. What matters is that the list of jobs, how they're billed, and what happens if something unexpected turns up are written down before work starts.",
        ],
      },
      {
        h: "Sort out access",
        list: [
          "How they get in: lockbox, key with a neighbor, or your manager",
          "Who else might be there, like cleaners, guests or other trades",
          "Anything they shouldn't touch or move",
          "Where to park in snow",
        ],
      },
      {
        h: "Ask for photos",
        paras: [
          "Before and after photos let you see the work from wherever you are, and they're a record if you sell or rent the place later.",
        ],
      },
      {
        h: "Keep one list",
        paras: [
          "Keep a running list of what needs doing, and send it in one go before each visit. It's cheaper than one-off calls, and nothing gets forgotten between seasons.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to be there for repairs?",
        a: "No, if access is agreed ahead of time. Ask for photos when the work is done.",
      },
      {
        q: "Should my property manager arrange the work?",
        a: "If you have one, it often works best that way. Tell the contractor who to coordinate with so nobody gets mixed messages.",
      },
    ],
    related: [
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/rentals-second-homes/property-managers", "For property managers"],
      ["/rentals-second-homes/vacation-rentals", "Repairs between rental guests"],
    ],
  },
];

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);

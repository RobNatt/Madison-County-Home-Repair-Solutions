/**
 * Guides: plain-English answers for homeowners and out-of-town owners.
 *
 * Rules: general advice only, no prices, no promises, and anything that's another
 * trade's job (plumbing, electrical, roofing, propane) says so. Each guide links to the
 * service pages it relates to. Plan: https://claude.ai/artifact/SCv4iqymvjS2ptdM41z2aY
 */
import type { Faq } from "./pages";

export type GuideSection = { h: string; paras?: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** ISO date, shown as "Updated". */
  updated: string;
  summary: string;
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];
  related: [string, string][];
};

export const guides: Guide[] = [
  {
    slug: "winterize-montana-cabin",
    title: "Winterizing a Montana cabin: a checklist for owners",
    metaTitle: "Winterizing a Montana Cabin: Checklist for Owners",
    metaDescription:
      "A plain checklist for closing up a cabin or second home in southwest Montana for winter: water, heat, doors, windows, critters and who checks on it.",
    updated: "2026-12-03",
    summary: "What to check before you close up a cabin or second home for the winter.",
    intro:
      "Winter in the Madison Valley is long, and an empty house has nobody to notice a problem until spring. This is the list to work through before you leave. Some items are yours, some belong to a plumber, propane supplier or roofer, and some are carpentry Rusty can help with.",
    sections: [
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
        q: "Should I leave the heat on or drain the cabin?",
        a: "Both work if done properly. A heated house needs reliable fuel and someone to notice if the heat fails; a drained house needs every line emptied. Ask a plumber which suits your place.",
      },
      {
        q: "Can Rusty winterize the plumbing?",
        a: "Plumbing is a licensed trade. Ask Rusty when you text; he'll say plainly if it's a job for a plumber.",
      },
    ],
    related: [
      ["/rentals-second-homes/second-home-maintenance", "Second-home maintenance"],
      ["/rentals-second-homes/cabin-open-close", "Cabin opening & winterizing"],
      ["/repairs/doors", "Door repair"],
    ],
  },
  {
    slug: "handyman-cost-rural-montana",
    title: "What affects the cost of handyman work in rural Montana",
    metaTitle: "What Affects Handyman Costs in Rural Montana",
    metaDescription:
      "Why handyman and carpentry costs vary in rural Montana, and simple ways to keep a job's cost down: batching small jobs, sending photos first and planning materials.",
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
      "How out-of-state owners of cabins and second homes in the Madison Valley can hire and work with a local contractor: checks to make, access, photos and clear lists.",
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

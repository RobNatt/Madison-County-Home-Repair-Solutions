/**
 * Single source of truth for business details.
 *
 * Anything marked `placeholder: true` (or listed in PLACEHOLDERS below) has NOT
 * been confirmed by Rusty. It renders with a dashed "placeholder" style on the
 * site, and the preview banner stays up until the list is empty.
 */

export type Placeholder<T> = { value: T; placeholder: boolean };

export const site = {
  name: "Madison County Home Repair Solutions",
  shortName: "Madison County Home Repair",
  owner: "Rusty Wiseman",
  tagline: "Reliable. Dependable. Quick response.",

  /** Domain bought 12/2: madisoncountyhomerepairsolution.com (set via NEXT_PUBLIC_SITE_URL on Vercel). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",

  /** Rusty's number from his sign-up (Dec 2). Swap for the Lead Inbox number once it's bought. */
  phone: {
    display: "(406) 581-4600",
    e164: "+14065814600",
    placeholder: false,
  },

  /** From Rusty's business card. */
  email: { value: "yellowstonebuilders@yahoo.com", placeholder: false }, // Confirmed by Rusty 12/3 (the card's Gmail bounces)

  /**
   * Montana contractor registration number. Rusty's card says "Licensed + Insured"; he didn't
   * have the number to hand on Dec 3. Set `value` to e.g. "MT Reg. #123456" once he sends it;
   * while null the number simply isn't shown (it doesn't block indexing).
   */
  license: { value: null as string | null, placeholder: false },

  /** Rob, Dec 3: open 7 days, 8am–7pm (Rusty schedules the work as he likes). */
  hours: "8am–7pm, 7 days a week",
  openingHours: { opens: "08:00", closes: "19:00" },

  address: {
    /** Business address Rusty gave Dec 3. Google profile stays service-area unless customers visit. */
    street: "5078 Highway 287 North, Unit 8",
    locality: "Ennis",
    region: "MT",
    postalCode: "59729",
    country: "US",
  },

  /** Confirmed Dec 3: Rusty has done jobs in every town here (Big Sky = the Yellowstone Club). */
  towns: {
    value: [
      "Ennis",
      "Cameron",
      "McAllister",
      "Jeffers",
      "Virginia City",
      "Nevada City",
      "Alder",
      "Laurin",
      "Sheridan",
      "Twin Bridges",
      "Harrison",
      "Pony",
      "Norris",
      "Big Sky",
    ],
    placeholder: false,
  },

  /** Towns Rusty will drive to for new work but hasn't worked in yet (no town pages for these). */
  driveTo: ["West Yellowstone", "Bozeman"],

  /** Default text pre-filled when someone taps "Text Rusty". */
  smsBody: "Hi Rusty, I have a job I'd like help with: ",

  /**
   * Analytics only loads after a visitor accepts the consent banner.
   * Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) to enable; with no ID, no banner and no analytics.
   */
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || null,
  },

  features: {
    /**
     * Turn the Rentals & Second Homes page off if Rusty doesn't want that work.
     * When false: the page 404s, and it drops out of the nav, footer, home page and sitemap.
     */
    rentals: true,
  },

  /** Wordmark drawn from the business card lettering (Dec 3). */
  logo: { src: "/logo-mark.svg" as string | null, placeholder: false },

  /**
   * Small accent marks from the business card (see design-system.md §5).
   * Redrawn 3 Dec 2026 as clean silhouettes in the card's style (the card's own art is too
   * low-res to trace). Gold-light, for navy backgrounds.
   */
  marks: {
    elk: "/marks/elk.svg" as string | null,
    trout: "/marks/trout.svg" as string | null,
  },
} as const;

/** Everything that still needs Rusty's sign-off. Shown in the preview banner. */
export const PLACEHOLDERS: string[] = ([
  site.phone.placeholder && "phone number",
  site.email.placeholder && "email",
  site.towns.placeholder && "service-area towns",
  // License number: not listed here because nothing renders until it's set (license line is hidden).
  // Job photos: empty photo slots are hidden on the live site, so they don't hold up launch.
] as (string | false)[]).filter((x): x is string => Boolean(x));

export const telHref = `tel:${site.phone.e164}`;
export const smsHref = (body: string = site.smsBody) =>
  `sms:${site.phone.e164}?&body=${encodeURIComponent(body)}`;

/** `short` is used in the desktop header, where space is tight. */
export type NavItem = { href: string; label: string; short?: string };

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/repairs", label: "Repairs" },
  { href: "/remodels-carpentry", label: "Remodels & Carpentry" },
  ...(site.features.rentals
    ? [{ href: "/rentals-second-homes", label: "Rentals & Second Homes", short: "Second Homes" }]
    : []),
  { href: "/about", label: "About" },
];

/**
 * Page title that fits Google's ~60-character display: adds " | Madison County Home Repair"
 * when there's room, otherwise uses the page title on its own (Google shows the site name separately).
 */
export function fitTitle(title: string): string | { absolute: string } {
  return title.length + 3 + site.shortName.length <= 60 ? title : { absolute: title };
}

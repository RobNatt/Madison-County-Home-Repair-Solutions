/**
 * Every photo position on the site, in one place.
 *
 * To fill a slot: save Rusty's photo to /public/photos/<file> and set `src` to "/photos/<file>".
 * Until then the slot renders as a clearly labeled box saying what to shoot and what to name it.
 * Real jobs only. No stock photos (design-system.md §6.3).
 */
export type Ratio = "4/3" | "3/2" | "4/5";

export type PhotoSlotData = {
  /** Shown on the empty slot, e.g. "Slot 04". */
  number: string;
  title: string;
  /** What Rusty should photograph. */
  shoot: string;
  /** Filename to save under /public/photos. */
  file: string;
  ratio: Ratio;
  /** Set to "/photos/<file>" once the real photo is in place. */
  src: string | null;
  /** Alt text for the real photo: describe the job, e.g. "Rebuilt porch steps with new treads". */
  alt: string;
};

const slot = (d: Omit<PhotoSlotData, "src"> & { src?: string | null }): PhotoSlotData => ({ src: null, ...d });

export const photos = {
  repairsHero: slot({
    number: "Slot 01",
    title: "Repairs page: Rusty at work",
    shoot: "Rusty mid-repair on a real job: hands on a door, trim or drywall. Landscape.",
    file: "repairs-hero.jpg",
    ratio: "4/3",
    alt: "",
  }),
  remodelsHero: slot({
    number: "Slot 02",
    title: "Remodels page: finished room",
    shoot: "A finished remodel or cabinet job, shot straight on in daylight. Portrait.",
    file: "remodel-hero.jpg",
    ratio: "4/5",
    alt: "",
  }),
  aboutPortrait: slot({
    number: "Slot 03",
    title: "About page: Rusty",
    shoot: "Rusty on a job site, looking at the camera, tools nearby. Portrait.",
    file: "rusty-portrait.jpg",
    ratio: "4/5",
    alt: "Rusty Wiseman",
  }),
} satisfies Record<string, PhotoSlotData>;

/** Recent-work strip on Home. Add or remove entries freely. */
export const recentWork: (PhotoSlotData & { caption: string; detail: string })[] = [
  { kind: "Before & after: porch, deck or stairs", file: "job-1.jpg" },
  { kind: "Kitchen, cabinets or built-ins", file: "job-2.jpg" },
  { kind: "Drywall or paint repair", file: "job-3.jpg" },
  { kind: "Tile or flooring", file: "job-4.jpg" },
  { kind: "Trim or finish carpentry close-up", file: "job-5.jpg" },
  { kind: "Door or window repair", file: "job-6.jpg" },
].map((j, i) => ({
  ...slot({
    number: `Slot ${String(i + 4).padStart(2, "0")}`,
    title: `Recent job ${i + 1}`,
    shoot: `${j.kind}. Landscape.`,
    file: j.file,
    ratio: "4/3",
    alt: "",
  }),
  /** PLACEHOLDER: e.g. "Rebuilt porch steps". */
  caption: `Recent job ${i + 1}`,
  /** PLACEHOLDER: e.g. "Cameron · new treads and railing". */
  detail: "Town · one line on what was done",
}));

/**
 * Home hero. AI-generated stand-in (a work truck by a log cabin, no people or logos).
 * Swap for a real photo of Rusty's truck on a valley job when there is one.
 */
export const heroImage = {
  src: "/photos/madison-valley-truck.jpg",
  alt: "Rusty's pickup at sunrise, with the Madison Range across the valley outside Ennis",
  generated: false,
};

/**
 * Rusty's own Madison Valley photos (sent Dec 3). Used in empty photo slots until real job
 * photos arrive, so live pages never show a dashed "photo goes here" box.
 */
export const valleyPhotos = [
  { src: "/photos/madison-valley-truck.jpg", alt: "Sunrise over the Madison Range from the hills above Ennis" },
  { src: "/photos/madison-range-sunrise.jpg", alt: "Sunrise behind the Madison Range, looking across the valley near Ennis" },
  { src: "/photos/madison-valley-deer.jpg", alt: "Mule deer grazing above the Madison Valley, with the Madison Range behind" },
];

/**
 * Every photo position on the site, in one place.
 *
 * To fill a slot: save Rusty's photo to /public/photos/<file> and set `src` to "/photos/<file>".
 * Until then the slot shows an AI-generated stand-in from `aiStandIns` (below), if it has one.
 *
 * AI STAND-INS (added 3 Dec 2026, Rob's call, overriding the "no stock photos" rule in
 * design-system.md §6.3 until Rusty sends job photos): no people, no logos, never captioned as
 * Rusty's work, and every one carries a small "Illustration" label on the page. Alt text
 * describes the scene, never "a job Rusty did". Replace each one with a real photo as it arrives
 * (set `src` on the slot; the stand-in is then ignored).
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
  /** True when `src` is an AI-generated stand-in, not a real photo. Shows an "Illustration" label. */
  generated?: boolean;
};

/** AI-generated stand-ins, keyed by the slot's real-photo filename. Files in /public/photos/ai. */
const ai = (name: string, alt: string) => ({ src: `/photos/ai/${name}.jpg`, alt });
export const aiStandIns: Record<string, { src: string; alt: string }> = {
  "repairs-hero.jpg": ai("drywall-patch", "A patched drywall wall in a log cabin, with a drywall knife and mud pan on a drop cloth"),
  "remodel-hero.jpg": ai("cabin-kitchen", "A rustic mountain-home kitchen with alder cabinets and a butcher block counter"),
  "rusty-portrait.jpg": ai("carpentry-workbench", "A carpenter's workbench with hand planes, chisels and a framing square"),
  "kitchen-1.jpg": ai("cabin-kitchen", "A rustic mountain-home kitchen with alder cabinets and a butcher block counter"),
  "bathroom-1.jpg": ai("cabin-bathroom", "A cabin bathroom with a slate-look tile shower and a wood vanity"),
  "finish-carpentry-1.jpg": ai("trim-casing", "Painted door casing and baseboard with tight mitered corners"),
  "built-in-1.jpg": ai("mudroom-built-in", "A pine mudroom bench with shelves and coat hooks beside a window"),
  "interior-painting-1.jpg": ai("painted-room", "A freshly painted living room with white walls and trim"),
  "drywall-1.jpg": ai("drywall-patch", "A patched drywall wall in a log cabin, with a drywall knife and mud pan on a drop cloth"),
  "second-home-1.jpg": ai("cabin-winter", "A log cabin with light snow and mountains behind"),
  "rental-repair-1.jpg": ai("rehung-door", "An interior wood door hung in a cabin hallway, with a drill and level on the floor"),
  "room-conversion-1.jpg": ai("painted-room", "A freshly painted living room with white walls and trim"),
  "cabinets-1.jpg": ai("cabin-kitchen", "A rustic mountain-home kitchen with alder cabinets and a butcher block counter"),
  "flooring-1.jpg": ai("plank-floor", "A wide-plank hardwood floor in an empty room, with a pull bar and mallet"),
  "tile-1.jpg": ai("cabin-bathroom", "A cabin bathroom with a slate-look tile shower and a wood vanity"),
  "door-1.jpg": ai("rehung-door", "An interior wood door hung in a cabin hallway, with a drill and level on the floor"),
  "punch-list-1.jpg": ai("trim-casing", "Painted door casing and baseboard with tight mitered corners"),
  "manager-1.jpg": ai("stained-siding", "A ranch house with stained wood siding, cottonwoods and mountains behind"),
  "exterior-1.jpg": ai("stained-siding", "A ranch house with stained wood siding, cottonwoods and mountains behind"),
  "deck-1.jpg": ai("cedar-deck", "A cedar deck with railing on the back of a rural house, hills and mountains behind"),
  "leak-repair-1.jpg": ai("drywall-patch", "A patched drywall wall in a log cabin, with a drywall knife and mud pan on a drop cloth"),
  "cabin-season-1.jpg": ai("cabin-winter", "A log cabin with light snow and mountains behind"),
  "log-home-1.jpg": ai("cabin-winter", "A log cabin with light snow and mountains behind"),
};

/** Fill an empty slot with its AI stand-in, if there is one. A real `src` always wins. */
export const withStandIn = (d: PhotoSlotData): PhotoSlotData => {
  if (d.src) return d;
  const s = aiStandIns[d.file];
  return s ? { ...d, src: s.src, alt: s.alt, generated: true } : d;
};

const slot = (d: Omit<PhotoSlotData, "src"> & { src?: string | null }): PhotoSlotData => withStandIn({ src: null, ...d });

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

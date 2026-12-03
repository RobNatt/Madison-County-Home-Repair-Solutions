import Image from "next/image";
import { valleyPhotos, type PhotoSlotData, type Ratio } from "@/lib/photos";

/** Set NEXT_PUBLIC_SHOW_PHOTO_SLOTS=1 locally to see the labeled empty slots while adding photos. */
const showEmptySlots = process.env.NEXT_PUBLIC_SHOW_PHOTO_SLOTS === "1";

const ratioCls: Record<Ratio, string> = {
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
};

/**
 * A photo position for Rusty's real job photos.
 * With `src` set it renders the photo. Without it, a labeled slot that reads as
 * "a photo goes here" (dashed outline, camera mark, what to shoot, filename to save),
 * never as a fake picture.
 */
export function PhotoSlot({
  photo,
  sizes = "(min-width: 1024px) 480px, 100vw",
  className = "",
  priority = false,
  showEmpty = false,
}: {
  photo: PhotoSlotData;
  sizes?: string;
  className?: string;
  priority?: boolean;
  showEmpty?: boolean;
}) {
  const ratio = ratioCls[photo.ratio];

  // No job photo yet: show one of Rusty's own Madison Valley photos (picked by slot, so
  // neighbouring pages vary) instead of an empty box. Pass `showEmpty` to see the labeled slot.
  if (!photo.src && !showEmpty) {
    const v = valleyPhotos[[...photo.number].reduce((n, c) => n + c.charCodeAt(0), 0) % valleyPhotos.length];
    return (
      <Image
        src={v.src}
        alt={v.alt}
        width={1200}
        height={photo.ratio === "4/5" ? 1500 : photo.ratio === "3/2" ? 800 : 900}
        sizes={sizes}
        priority={priority}
        className={`${ratio} w-full rounded-md object-cover ${className}`}
      />
    );
  }

  if (photo.src) {
    const img = (
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={photo.ratio === "4/5" ? 1500 : photo.ratio === "3/2" ? 800 : 900}
        sizes={sizes}
        priority={priority}
        className={`${ratio} w-full rounded-md object-cover ${photo.generated ? "" : className}`}
      />
    );
    if (!photo.generated) return img;
    // AI stand-in: always labeled, so it never passes as a photo of Rusty's work.
    return (
      <figure className={`relative ${className}`}>
        {img}
        <figcaption className="absolute bottom-2 right-2 rounded-sm bg-navy-deep/75 px-2 py-0.5 text-xs font-semibold tracking-wide text-paper">
          Illustration
        </figcaption>
      </figure>
    );
  }

  // No real photo yet: show nothing on the live site (never a stand-in or a "photo goes here" box).
  if (!showEmptySlots) return null;

  return (
    <figure
      data-placeholder
      aria-label={`Empty photo slot: ${photo.title}`}
      className={`${ratio} ${className} flex w-full flex-col justify-between rounded-md border-2 border-dashed border-border bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(214_209_199/0.35)_14px_15px)] p-4 sm:p-5`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-label rounded-sm bg-cedar px-2 py-1 text-card">Photo slot</span>
        <span className="text-label text-graphite">{photo.number}</span>
      </div>

      <div className="flex flex-col items-start gap-2">
        <CameraMark />
        <p className="font-display text-lg font-bold leading-tight text-navy">{photo.title}</p>
        <p className="text-base leading-snug text-graphite">{photo.shoot}</p>
      </div>

      <p className="truncate font-mono text-sm text-graphite" title={`Save as /public/photos/${photo.file}`}>
        /photos/{photo.file}
      </p>
    </figure>
  );
}

function CameraMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" aria-hidden="true" className="size-7 text-cedar">
      <path d="M3 7h4l2-3h6l2 3h4v13H3V7Z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

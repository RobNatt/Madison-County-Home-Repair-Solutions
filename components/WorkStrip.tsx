"use client";

import { useEffect, useRef, useState } from "react";
import type { PhotoSlotData } from "@/lib/photos";
import { ArrowIcon } from "./Icons";
import { PhotoSlot } from "./PhotoSlot";

export type WorkItem = PhotoSlotData & { caption: string; detail?: string };

/**
 * Recent-work strip (design-system.md §7.2): native horizontal scroll with snap, no autoplay,
 * the next photo peeks on mobile, and prev/next buttons on desktop.
 */
export function WorkStrip({ items: all }: { items: WorkItem[] }) {
  const items = all.filter((i) => i.src);
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function step(dir: 1 | -1) {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (first.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
  }

  const btn =
    "grid size-11 place-items-center rounded-sm border-2 border-navy text-navy transition-colors hover:bg-navy hover:text-paper disabled:invisible";

  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-4 hidden justify-end gap-2 md:flex">
        <button type="button" onClick={() => step(-1)} disabled={atStart} className={btn} aria-label="Previous jobs">
          <ArrowIcon dir="left" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} className={btn} aria-label="More jobs">
          <ArrowIcon />
        </button>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Recent work"
        className="work-strip -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6"
      >
        {items.map((item) => (
          <li key={item.file} className="w-[82%] shrink-0 md:w-[360px]">
            <figure>
              <PhotoSlot photo={item} sizes="(min-width: 768px) 360px, 82vw" />
              <figcaption className="mt-3">
                <span className={`font-display block text-lg font-bold text-navy ${item.src ? "" : "placeholder-mark"}`}>{item.caption}</span>
                {item.detail && <span className="block text-base text-graphite">{item.detail}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

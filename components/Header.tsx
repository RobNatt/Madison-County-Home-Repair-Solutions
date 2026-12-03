"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, smsHref, telHref } from "@/lib/site";
import type { ReactNode } from "react";
import { CloseIcon, MenuIcon, PhoneIcon, TextIcon } from "./Icons";

/**
 * Sticky header (design-system.md §6.1, §7.1).
 * - Shrinks past 48px of scroll (IntersectionObserver on a sentinel, no scroll listener).
 * - Text + Call are never hidden at any width; the header shrinks around them, they don't shrink.
 * - Fixed position; <main> reserves the full height so nothing jumps.
 */
export function Header() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = scrolled || open;

  return (
    <>
      {/* 48px sentinel: when it leaves the viewport, the header goes compact */}
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-12" />

      <header
        data-scrolled={scrolled}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-pencil ${
          dark ? "on-navy border-navy-deep bg-navy" : "border-line bg-paper"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center gap-2 px-4 transition-[height] duration-200 ease-pencil sm:gap-3 sm:px-6 ${
            scrolled ? "h-14 lg:h-16" : "h-[72px] lg:h-[88px]"
          }`}
        >
          <Link
            href="/"
            aria-label={`${site.name}: home`}
            className={`mr-auto flex min-h-11 min-w-0 origin-left items-center gap-3 transition-transform duration-200 ease-pencil ${
              scrolled ? "scale-[0.8]" : "scale-100"
            }`}
          >
            {/* Tablet and up: the full lockup from Rusty's card (elk, name, gold rule, trout). */}
            <Image
              src={dark ? "/logo-header-light.svg" : "/logo-header.svg"}
              alt=""
              width={390}
              height={50}
              priority
              className="hidden h-[50px] w-auto md:block lg:h-[56px]"
            />
            {/* Phones: elk tile + name, so the Text and Call buttons still fit. */}
            <span className="contents md:hidden">
              <LogoSlot dark={dark} />
            </span>
            <span
              className={`font-display text-[15px] font-extrabold leading-[1.1] sm:text-lg md:hidden ${
                dark ? "text-paper" : "text-navy"
              }`}
            >
              <span className="block">Madison County</span>
              <span className="block">
                Home Repair<span className="hidden min-[420px]:inline"> Solutions</span>
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.filter((item) => item.href !== "/").map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-sm px-3 py-2 text-base font-semibold underline-offset-[6px] hover:underline ${
                        dark ? "text-paper" : "text-navy"
                      } ${active ? "underline decoration-gold decoration-[3px]" : ""}`}
                    >
                      {item.short ?? item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <HeaderAction href={smsHref()} event="click_to_text" label="Text" ariaLabel="Text Rusty about a job" wideLabel="Text Rusty" primary dark={dark}>
            <TextIcon />
          </HeaderAction>
          {/* On desktop the Call button carries the number itself (design-system.md §6.1 item 2) */}
          <HeaderAction
            href={telHref}
            event="click_to_call"
            label="Call"
            ariaLabel={`Call Rusty at ${site.phone.display}`}
            wideLabel={<span className={`tabular-nums ${site.phone.placeholder ? "placeholder-mark" : ""}`}>{site.phone.display}</span>}
            dark={dark}
          >
            <PhoneIcon />
          </HeaderAction>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className={`grid size-12 shrink-0 place-items-center rounded-sm xl:hidden ${dark ? "text-paper" : "text-navy"}`}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Main menu"
          hidden={!open}
          className="border-t border-navy-600 bg-navy px-4 pb-6 pt-2 xl:hidden"
        >
          <ul className="mx-auto max-w-[1180px]">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-navy-600">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="font-display block py-4 text-xl font-bold text-paper aria-[current=page]:text-gold-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}

function HeaderAction({
  href,
  event,
  label,
  ariaLabel,
  wideLabel,
  primary = false,
  dark,
  children,
}: {
  href: string;
  event: string;
  /** Under 420px: icon with this tiny label underneath. 420px–lg: icon + this label inline. */
  label: string;
  ariaLabel: string;
  /** lg and up. */
  wideLabel: ReactNode;
  primary?: boolean;
  dark: boolean;
  children: ReactNode;
}) {
  const tone = primary
    ? "bg-gold text-navy hover:bg-gold-hover"
    : dark
      ? "border-2 border-gold-light text-paper hover:bg-navy-600"
      : "border-2 border-navy text-navy hover:bg-navy hover:text-paper";
  return (
    <a
      href={href}
      data-event={event}
      aria-label={ariaLabel}
      className={`flex size-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-sm font-semibold transition-colors duration-150 min-[420px]:h-12 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:gap-2 min-[420px]:px-4 ${tone}`}
    >
      {children}
      <span className="text-[11px] leading-none min-[420px]:text-base lg:hidden">{label}</span>
      <span className="hidden text-base lg:inline">{wideLabel}</span>
    </a>
  );
}

/** Logo mark (public/logo-mark.svg). Falls back to a labeled slot if site.logo.src is cleared. */
function LogoSlot({ dark }: { dark: boolean }) {
  if (site.logo.src) {
    return <Image src={site.logo.src} alt="" width={44} height={44} className="size-11 shrink-0" priority />;
  }
  return (
    <span
      title="Logo placeholder: add the real logo file and set site.logo.src"
      data-placeholder
      className={`hidden size-11 shrink-0 place-items-center rounded-sm border-2 border-dashed text-[10px] font-bold uppercase tracking-wider sm:grid ${
        dark ? "border-gold-light text-gold-light" : "border-cedar text-cedar"
      }`}
    >
      Logo
    </span>
  );
}

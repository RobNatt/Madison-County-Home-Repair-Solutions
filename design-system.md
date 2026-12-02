# Madison County Home Repair Solutions — Design System

Licensed and insured handyman work in Ennis, Montana. Owner and carpenter: Rusty Wiseman.

**The site has one job: get people to call or text Rusty.** Every decision below follows from that. If a choice makes the phone number harder to find, slower to tap, or less believable, it's wrong.

Source of truth for the look is Rusty's business card: navy and gold on a light warm-gray base, bold slab-serif lettering, a small elk and a trout, and the tagline **Reliable + Dependable + Quick Response.**

---

## 1. Reference points

Use these named places as the test. They're more useful than adjectives like "rustic" or "modern."

| Reference | What we take from it | What we leave behind |
|---|---|---|
| **A small-town Montana hardware store** (the kind with a hand-painted sign, wood floors, and aisle cards that say exactly what's on the shelf) | Plain labels. Bold slab lettering on signs. Things organized so you find what you need in one glance. Prices and phone numbers in large print. | Clutter, faux-distressed textures, "Est. 18XX" nostalgia |
| **A fly shop on the Madison River** (a corkboard of hand-tied flies, a chalkboard river report, a staffer who knows the water) | Local knowledge stated plainly ("Serving Ennis, Virginia City, Cameron, Harrison"). Small, precise detail. Quiet confidence. | Lodge-luxury styling, trophy imagery, wood-grain backgrounds |
| **A well-used carpenter's pencil** (flat, sharpened with a knife, marks on lumber) | Flat shapes, no gloss. Square-ish corners. Short, decisive marks such as rules, tick marks, and underlines. Honest wear: real photos of real jobs. | Fake grunge, drop shadows, gradients, glassmorphism |

**Gut check:** would this look at home on a sign in that hardware store, or on the fly shop's chalkboard? If it looks like a SaaS landing page or a resort brochure, pull it back.

---

## 2. Color

### Tokens

```css
:root {
  /* Brand (from the business card) */
  --navy:        #1B2B44; /* primary: header, buttons, headings */
  --navy-deep:   #121D2F; /* footer, pressed states */
  --navy-600:    #2E4366; /* hover on navy, secondary fills */
  --gold:        #C9A227; /* accent: fills, rules, icons ON NAVY only */
  --gold-light:  #E6CB72; /* gold text on navy at small sizes */
  --gold-deep:   #76590C; /* gold-family TEXT on light backgrounds */

  /* Base (warm-gray card stock) */
  --paper:       #EEEBE5; /* page background */
  --card:        #F8F6F2; /* raised surfaces: cards, form fields */
  --line:        #D6D1C7; /* decorative dividers only */
  --border:      #857F74; /* form field and control borders */

  /* Text */
  --ink:         #1A1D22; /* body text */
  --graphite:    #4A4D52; /* secondary text, captions (pencil-lead gray) */

  /* Status (use sparingly) */
  --cedar:       #9E3B26; /* errors, "urgent repair" tags */
  --moss:        #3F6B3A; /* success: "Message sent" */
}
```

> The hex values are estimated from a description of the card, not sampled from it. Before launch, hold a printed swatch next to the real card and adjust `--navy` and `--gold` by eye. Then re-run the contrast checks below.

### Contrast check (WCAG 2.2)

I checked these with a contrast script because the UI/UX Pro Max skill isn't installed in this environment. Ratios are computed from the tokens above.

| Foreground | Background | Ratio | Allowed use |
|---|---|---|---|
| `--ink` | `--paper` | 14.2 : 1 | Body text ✅ |
| `--navy` | `--paper` | 12.0 : 1 | Headings, links ✅ |
| `--graphite` | `--paper` | 7.1 : 1 | Secondary text ✅ |
| `--gold-deep` | `--paper` | 5.5 : 1 | Small gold-family text, eyebrow labels ✅ |
| `--gold` | `--navy` | 5.9 : 1 | Gold text or icons on navy ✅ |
| `--gold-light` | `--navy` | 8.9 : 1 | Small gold text on navy ✅ |
| `--navy` | `--gold` | 5.9 : 1 | Navy text on a gold button ✅ |
| `#FFFFFF` | `--navy` | 14.2 : 1 | Button labels ✅ |
| `--cedar` | `--card` | 6.3 : 1 | Error text ✅ |
| `--moss` | `--card` | 5.8 : 1 | Success text ✅ |
| `--border` | `--paper` | 3.3 : 1 | Input borders (non-text 3:1) ✅ |
| `--gold` | `--paper` | **2.0 : 1** | ❌ **Never use for text or for meaningful icons on light backgrounds.** Decorative rules only. |
| `--line` | `--paper` | **1.3 : 1** | ❌ Decorative dividers only. Never as a form border. |

### Usage rules

- **Ratio:** about 70% paper/card, 20% navy, 10% gold or less. Gold is the brass hardware, not the door.
- **Gold goes on navy.** On light backgrounds, gold appears only as a thick rule, an underline, or a fill behind navy text.
- **One gold button per screen region:** the primary call-to-action, **"Text Rusty about a job."** Tap-to-call sits beside it as a navy outline. Everything else is navy or outlined.
- No gradients. No tints of gold behind large areas. Flat color, like paint on a sign.

---

## 3. Typography

### Pairing

| Role | Family | Why |
|---|---|---|
| Headings, phone number, tagline | **Bitter** (variable, 700–800) | Sturdy slab serif with a large x-height, so it reads like painted hardware-store signage and stays legible at small sizes on phones. Closest free match to the card's bold slab lettering. |
| Body, UI, forms | **Source Sans 3** (variable, 400–600) | Clean humanist sans with open shapes. It has tabular figures for prices and phone numbers. |

**Pairing check:** both are humanist designs with similar x-heights, so a Bitter heading over Source Sans body text doesn't look like a size jump. The contrast comes from the slabs and the weight, not from mismatched proportions. Don't swap in a geometric sans like Futura or Montserrat: their round shapes fight the slabs.

```css
--font-display: "Bitter", "Roboto Slab", Rockwell, Georgia, serif;
--font-body: "Source Sans 3", "Source Sans Pro", system-ui, -apple-system, "Segoe UI", sans-serif;
```

Self-host both as WOFF2 with only the Latin subset, `font-display: swap`. Preload Bitter 800 only, because it's in the header and hero.

### Scale (mobile → desktop, fluid)

| Token | Size | Font / weight | Line height | Use |
|---|---|---|---|---|
| `--t-display` | `clamp(2.25rem, 6vw, 3.75rem)` | Bitter 800 | 1.05 | Hero headline only |
| `--t-h1` | `clamp(1.875rem, 4.5vw, 2.75rem)` | Bitter 800 | 1.1 | Page titles |
| `--t-h2` | `clamp(1.5rem, 3.5vw, 2.125rem)` | Bitter 700 | 1.15 | Section headers |
| `--t-h3` | `1.25rem` | Bitter 700 | 1.25 | Card titles, service names |
| `--t-phone` | `clamp(1.5rem, 4vw, 2rem)` | Bitter 800, `tabular-nums` | 1 | Phone number in hero and footer |
| `--t-body` | `1.125rem` (18px) | Source Sans 3 400 | 1.6 | Body. Many readers are older homeowners, so don't go below 18px. |
| `--t-small` | `1rem` | Source Sans 3 400 | 1.5 | Captions, form hints |
| `--t-label` | `0.875rem`, `letter-spacing: 0.08em`, uppercase | Source Sans 3 600 | 1.2 | Eyebrow labels such as "RECENT WORK", badges |

- Keep body lines to 65 characters or fewer (`max-width: 65ch`).
- Headings are sentence case: "Decks, doors, and drywall." Not Title Case. All-caps is for small labels only.
- On the website the tagline is set as `Reliable. Dependable. Quick response.` (the card uses plus signs). Bitter 700, navy, or gold-light on navy. The plus sign survives as a list bullet and in the trust strip.

---

## 4. Space, shape, and texture

```css
--space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
--space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 72px; --space-9: 112px;

--radius-sm: 2px;   /* buttons, inputs: pencil-flat, not pill-shaped */
--radius-md: 4px;   /* cards, photos */
--rule: 4px solid var(--gold);    /* the signature mark: a short, thick gold rule */
--max-width: 1180px;
```

- **Corners are almost square.** No pill buttons, no 16px+ rounded cards.
- **No drop shadows.** Separate surfaces with color (paper vs. card) and a 1px `--line` border.
- **Signature mark:** a short gold rule, 48px wide and 4px thick, set above section headers, like a pencil tick on lumber. This is the brand's repeating mark. Use it consistently and don't invent others.
- Section vertical padding: `--space-8` on mobile, `--space-9` on desktop.

---

## 5. Accent marks: elk and trout

The elk and trout from the card are **small accent marks only.** They say "this is a Madison Valley business" without turning the site into a lodge.

| Do | Don't |
|---|---|
| Single-color line art from the card, redrawn as clean SVG | Use them as the logo, hero art, or a background pattern |
| 20–40px tall | Go larger than 48px anywhere |
| Navy on light, or gold on navy | Use a full-color or photo version |
| Use at most **one per screen**: the elk in the footer, the trout beside the "Service area" heading | Put them in buttons, form fields, or next to the phone number |
| `aria-hidden="true"` (decorative) | Animate them |

---

## 6. Components

### 6.1 Sticky header (the most important component)

The phone number and the call and text actions are **never off-screen** at any scroll position or screen width.

**Contents, left to right:**
1. Wordmark: "Madison County Home Repair Solutions" in Bitter 800. On narrow phones, shorten to "Madison County Home Repair" with the full name in `aria-label`.
2. *(Desktop only)* The phone number as text, in Bitter 700 with `tabular-nums`.
3. **Text** button: gold fill, navy text, message icon. `href="sms:+1406XXXXXXX"`. Texting is the primary action.
4. **Call** button: navy outline, navy text, phone icon. `href="tel:+1406XXXXXXX"`. On desktop it shows the number itself.

| State | Height (mobile / desktop) | Background | Notes |
|---|---|---|---|
| Top of page | 72px / 88px | `--paper` with a 1px `--line` bottom border | Wordmark full size |
| Scrolled (> 48px) | 56px / 64px | `--navy`, wordmark in paper color | Wordmark shrinks 20%. Buttons keep their full tap size. |

- Buttons stay **at least 48×48px** in both states. The header shrinks around the buttons, never the buttons.
- Under 360px wide, the buttons become icon-only, each with a visible label underneath at 11px or an `aria-label`. They never disappear.
- Label the buttons with a verb and the channel: "Call Rusty" and "Text Rusty." A first name builds trust in a small town.
- Track both as conversion events (`click_to_call`, `click_to_text`).

### 6.2 Buttons

| Variant | Style | Use |
|---|---|---|
| Primary | `--gold` fill, `--navy` text, Source Sans 3 600 | "Text Rusty about a job." One per region. |
| Secondary | 2px `--navy` border, transparent fill, `--navy` text | Call (beside Text), "See more work" |
| On navy | `--gold` fill stays; secondary becomes a 2px `--gold-light` border with paper text | Header after scroll, footer |

Minimum 48px tall, `--radius-sm`, padding `12px 20px`. Hover darkens one step (gold → `#B48F1E`, navy → `--navy-600`). Focus ring: `3px solid var(--navy)` with `2px` offset; on navy, use `--gold-light`.

### 6.3 Hero

- Headline in plain words: "Home repairs in Ennis, done right and done quick."
- The tagline sits under the headline with a gold rule.
- The phone number is shown large (`--t-phone`) as a tap target, next to the Call and Text buttons.
- A trust line in `--graphite`: "Licensed & insured · Serving the Madison Valley · Owner-operated."
- Image: a real photo of Rusty working, or of a finished job. **No stock photos.** The current hero (a work truck by a log cabin, Madison Range behind, late-afternoon light, no people or logos) is an AI-generated stand-in, approved for launch, to be replaced by a real photo of Rusty's truck on a job. On phones it sits *after* the job form, so the form stays near the top.
- Empty photo positions are **labeled photo slots**, never generic images: dashed outline, a "Photo slot" tag, a slot number, what to shoot, and the filename to save as.

### 6.4 Trust strip

A row of 3–4 short facts in `--t-label` caps, separated by gold `+` signs (an echo of the tagline): `LICENSED + INSURED + LOCAL TO ENNIS + FREE ESTIMATES`. Put it directly under the hero, before any services.

### 6.5 Service cards

`--card` background, 1px `--line` border, `--radius-md`. A Bitter h3, two lines of plain description, and an optional one-line example ("Replaced a rotted deck stair in Cameron"). No icons-in-circles. If a card needs a visual, use a small photo crop.

### 6.6 Recent-work strip

See Motion (§7.2). Each item is a photo (4:3, `--radius-md`), a Bitter 700 caption ("Cabin door rehang, Virginia City"), and an optional short line in `--graphite`. Real jobs only. Ask permission before naming a road or client.

### 6.7 Contact form (secondary to call/text)

Three fields: name, phone, "What needs fixing?" Optional photo upload. `--card` fields with a 1px `--border`, 18px text, labels above the fields (not placeholders). The submit button is navy, not gold, because gold is reserved for Text. Under the button: "Or just call or text Rusty: (406) XXX-XXXX."

### 6.8 Footer

`--navy-deep`. The phone number large in gold, the Call and Text buttons again, the service area towns, license and insurance info, hours, and the elk mark (24px, gold).

---

## 7. Motion

The philosophy is the hardware store's: things stay where you put them. Only three things move.

### 7.1 Header shrink

| Property | Value |
|---|---|
| Trigger | Page scrolled past 48px. Detect with an `IntersectionObserver` on a 1px sentinel at the top of the page, not a scroll listener. |
| Animates | Header `height`, wordmark `transform: scale(0.8)`, and `background-color` paper → navy |
| Duration / easing | 200ms, `cubic-bezier(0.2, 0, 0, 1)` |
| Never animates | The Call and Text buttons' size, position, or visibility |
| Reduced motion | Same state change, instant (0ms) |

Reserve the header's full height with `padding-top` on `<main>` so content never jumps (no layout shift).

### 7.2 Recent-work strip (sideways scroll)

| Property | Value |
|---|---|
| Mechanism | Native horizontal scroll: `overflow-x: auto; scroll-snap-type: x mandatory;` with each item `scroll-snap-align: start`. No carousel library. |
| Item width | 82% on mobile so the next photo peeks and shows there's more. 360px fixed on desktop. Gap `--space-4`. |
| Autoplay | **None.** People scroll it themselves. |
| Desktop controls | Prev/next buttons (44px, navy outline) that call `scrollBy({ left: ±itemWidth, behavior: 'smooth' })`. Hide each button at its end of the strip. |
| Keyboard | The strip is focusable (`tabindex="0"`, `role="region"`, `aria-label="Recent work"`) so arrow keys scroll it |
| Edges | Hide the scrollbar on touch. On desktop show a thin `--line` track. |
| Reduced motion | `scroll-behavior: auto` for the buttons. Snapping stays on. |

### 7.3 Section-header reveal (the only reveal on the site)

| Property | Value |
|---|---|
| Applies to | Section `h2` and its gold rule. **Nothing else:** not cards, photos, buttons, or body text. |
| Effect | A pencil-stroke wipe: the heading uncovers left → right (`clip-path: inset(0 100% 0 0) → inset(0)`), then the gold rule draws `scaleX(0) → 1` from the left, 120ms later. No fade-up. |
| Duration / easing | 420ms heading, 320ms rule, `cubic-bezier(0.2, 0, 0, 1)` |
| Trigger | `IntersectionObserver`, threshold 0.2. Runs **once**, never in reverse. |
| No-JS | Headers are visible by default. An inline script adds `.reveal-ready` to `<html>` before paint. If the app hasn't hydrated within 3s, `.reveal-fallback` shows everything, so a failed script never leaves headers invisible. |
| Reduced motion | `@media (prefers-reduced-motion: reduce)`: no transform or opacity change. Headers are just there. |

### Not allowed

Parallax, scroll-jacking, animated counters, auto-rotating testimonials, bouncing or pulsing call buttons, animated elk or trout, page-transition effects, loading spinners on static pages.

---

## 8. Voice and copy

Write like Rusty talking at the hardware-store counter: short sentences, specific jobs, no sales pitch.

| Write | Not |
|---|---|
| "I fix what's broken and build what's missing." | "Your premier full-service home improvement partner." |
| "Text me a photo of the problem and I'll tell you if I can help." | "Contact us today for a free consultation!" |
| "Most calls returned the same day." | "Unmatched customer service." |
| "Licensed & insured in Montana." | "Fully certified professionals." |

- First person, as Rusty ("I"). It's a one-carpenter business, and that's the selling point.
- Name real towns: Ennis, Cameron, Virginia City, Harrison, McAllister, Norris.
- Only promise "Quick Response" with something concrete Rusty can stand behind, such as "Same-day callback." Confirm the exact wording with him.
- Put the phone number in text (not just in a button) at least three times on the home page: header, hero, and footer.

---

## 9. Accessibility and performance baseline

- WCAG 2.2 AA. All pairs used are in the §2 table. Don't introduce new pairs without checking them.
- Tap targets are at least 48×48px, with at least 8px between Call and Text.
- `tel:` and `sms:` links include the full `+1` number. Visible text uses the `(406) XXX-XXXX` format.
- Visible focus rings on everything (§6.2). Never `outline: none` without a replacement.
- One `h1` per page. Section headers are `h2`.
- Photos: WebP/AVIF, `loading="lazy"` except the hero, explicit `width`/`height`, and alt text that describes the job ("Rebuilt porch steps with new treated-pine treads").
- Budget: LCP under 2.0s on a 4G phone, which matters on rural Madison Valley coverage. Two font families, no icon font (inline SVG), no carousel or animation libraries.
- Add `LocalBusiness` / `HomeAndConstructionBusiness` schema with phone, service area, and hours.

---

## 10. Quick checklist before shipping a page

- [ ] Call and Text are visible at every scroll position, at 320px wide and up
- [ ] The phone number appears as text at least three times
- [ ] Gold is never text on a light background (use `--gold-deep`)
- [ ] There's exactly one gold button per region
- [ ] There's at most one elk or trout mark per screen, 48px or smaller
- [ ] Only the header, the work strip, and section headers move
- [ ] Reduced motion is respected
- [ ] Every photo is a real job, with no stock photos
- [ ] It passes the gut check: hardware-store sign, fly-shop chalkboard, or carpenter's pencil? Not a SaaS page or a resort brochure

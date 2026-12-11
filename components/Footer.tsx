import Link from "next/link";
import { nav, site, smsHref, telHref } from "@/lib/site";
import { AccentMark } from "./AccentMark";
import { PrivacyChoicesLink } from "./ConsentBanner";

const footerExtra = [
  { href: "/service-area", label: "Towns served" },
  { href: "/faq", label: "Questions" },
  { href: "/guides", label: "Guides" },
  { href: "/request-a-job", label: "Request a job" },
];

export function Footer() {
  return (
    <footer className="on-navy bg-navy-deep text-paper/90">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
        <div>
          <p className="font-display text-xl font-extrabold text-paper">{site.name}</p>
          <p className="mt-1">Home repair, remodels and carpentry across Madison County, Montana. Based in Ennis.</p>
          <a href={telHref} data-event="click_to_call" className="text-phone mt-4 inline-block whitespace-nowrap py-3 text-gold">
            <span className={site.phone.placeholder ? "placeholder-mark" : ""}>{site.phone.display}</span>
          </a>
          <p className="mt-1 flex flex-wrap gap-x-5">
            <a href={smsHref()} data-event="click_to_text" className="inline-flex min-h-11 items-center font-semibold text-gold-light underline underline-offset-4">
              Text Rusty about a job
            </a>
            <a href={`mailto:${site.email.value}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
              <span className={site.email.placeholder ? "placeholder-mark" : ""}>{site.email.value}</span>
            </a>
          </p>
          <p className="mt-4 text-base">
            {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
          </p>
          <p className="mt-2 text-base">
            Licensed &amp; insured in Montana{site.license.value ? ` · ${site.license.value}` : ""}
            <br />
            Calls and texts {site.hours}
          </p>
        </div>

        <div>
          <p className="text-label text-gold-light">Towns served in Madison County, Montana</p>
          <p className={`mt-3 text-base leading-relaxed ${site.towns.placeholder ? "placeholder-mark" : ""}`}>
            {site.towns.value.join(" · ")}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-label text-gold-light">Pages</p>
          <ul className="mt-2">
            {[...nav, ...footerExtra].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-navy-600">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-base sm:px-6">
          <p>
            © {new Date().getFullYear()} {site.name}. Owner-operated by Russel &ldquo;Rusty&rdquo; Wiseman.
          </p>
          <p className="flex flex-wrap gap-x-5">
            <Link href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4">Privacy Policy</Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center underline underline-offset-4">Terms</Link>
            <PrivacyChoicesLink />
            <a
              href="https://ntechdigital.solutions/"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              Website by N-Tech Digital Solutions
            </a>
          </p>
          <AccentMark kind="elk" size={24} />
        </div>
      </div>
    </footer>
  );
}

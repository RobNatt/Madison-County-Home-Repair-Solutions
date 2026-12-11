import { site } from "@/lib/site";

/**
 * LocalBusiness (HomeAndConstructionBusiness) JSON-LD, rendered on every page from the root layout.
 * Deliberately has no aggregateRating, review or priceRange. Hours: 8am–7pm, 7 days.
 */
export function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.shortName,
    description: `Handyman and carpenter in Ennis, Madison County, Montana. ${site.owner} does home repairs, remodels and carpentry across Madison County, Montana, including Ennis, Virginia City, Sheridan and Twin Bridges, and over to Big Sky.`,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email.value,
    slogan: site.tagline,
    founder: { "@type": "Person", name: site.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    // Spell out "Madison County, Montana": AI answers confused it with Madison Counties in other states (Dec 2026 test).
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Madison County, Montana",
        containedInPlace: { "@type": "State", name: "Montana" },
      },
      ...site.towns.value.map((town) => ({
        "@type": "City",
        name: `${town}, Montana`,
        containedInPlace: { "@type": "State", name: "Montana" },
      })),
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: site.openingHours.opens,
      closes: site.openingHours.closes,
    },
    knowsAbout: ["Home repair", "Remodeling", "Carpentry", "Cabinetry", "Painting", "Drywall repair", "Flooring", "Tile"],
    ...(site.logo.src ? { logo: `${site.url}/logo-mark.png`, image: `${site.url}/logo-wordmark.png` } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}

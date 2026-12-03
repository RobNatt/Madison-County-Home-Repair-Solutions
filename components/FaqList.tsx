import type { Faq } from "@/lib/pages";

/**
 * Questions and answers, with FAQPage JSON-LD that matches the visible text word for word.
 * Native <details> so it works without JavaScript and every answer is in the HTML.
 */
export function FaqList({ faqs, className = "" }: { faqs: Faq[]; className?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className={className}>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      <div className="border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line py-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
              {f.q}
              <span aria-hidden="true" className="font-display text-xl text-gold-deep group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-2 max-w-[65ch] text-graphite">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site, fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Terms and Text Message Terms"),
  description: `Terms for using the ${site.name} website and receiving text messages from ${site.owner}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="December 3, 2026">
      <p>
        These terms cover your use of this website and the text messages you can receive from {site.name}, a business
        owned and run by Russel &ldquo;Rusty&rdquo; Wiseman in Ennis, Montana.
      </p>

      <h2>Using this website</h2>
      <p>
        This site describes the work {site.owner} does and lets you send a job request. Sending a request doesn&apos;t
        create a contract. The details of any job, including the work, timing and price, are agreed between you and{" "}
        {site.owner} directly.
      </p>

      <h2>Text message terms</h2>
      <ul>
        <li>
          <strong>Program:</strong> {site.name} customer texts. When you send the job form (sending it means you agree to texts), or
          give your number to {site.owner} and agree to texts, you may receive messages about your job request,
          scheduling, follow-up after a job, review requests, and occasional messages asking if you have more work.
        </li>
        <li>
          <strong>Frequency:</strong> message frequency varies.
        </li>
        <li>
          <strong>Cost:</strong> message and data rates may apply.
        </li>
        <li>
          <strong>Opt out:</strong> reply STOP at any time to stop receiving texts. You&apos;ll get one message confirming
          you&apos;ve been removed.
        </li>
        <li>
          <strong>Help:</strong> reply HELP, or call {site.phone.display}, or email {site.email.value}.
        </li>
        <li>
          <strong>Age:</strong> you must be 18 or older to sign up for text messages.
        </li>
        <li>Carriers are not liable for delayed or undelivered messages.</li>
        <li>If you'd rather not get texts, call {site.phone.display} instead of using the form, or reply STOP at any time.</li>
        <li>
          Your information is handled as described in our <Link href="/privacy">Privacy Policy</Link>. We never share
          your mobile number or text opt-in with third parties for their marketing.
        </li>
      </ul>

      <h2>Contact</h2>
      <p>
        {site.name}, {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode} ·{" "}
        <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a> ·{" "}
        <a href={`mailto:${site.email.value}`}>{site.email.value}</a>
      </p>
    </LegalPage>
  );
}

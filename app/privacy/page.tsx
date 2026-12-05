import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site, fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Privacy Policy"),
  description: `How ${site.name} collects and uses the information you share, including text messages.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 3, 2026">
      <p>
        {site.name} is a handyman business owned and run by Russel &ldquo;Rusty&rdquo; Wiseman in Ennis, Montana. This page explains what
        information we collect, how we use it, and the choices you have.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>What you send us through the job form on this site: your name, phone number, town, the job you need done and how soon.</li>
        <li>What you share when you call, text or email us.</li>
        <li>
          If you choose &quot;Allow&quot; on the cookie banner, basic website analytics (pages visited, device type). Nothing loads
          until you allow it, and you can change your choice any time from &quot;Privacy choices&quot; at the bottom of each page.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your request, set up a call or visit, and do the work.</li>
        <li>To text or call you about your job, ask how the work went, and ask for a review.</li>
        <li>Now and then, to ask past customers if they have more work around their home.</li>
      </ul>

      <h2>Text messages</h2>
      <p>
        If you give us your phone number and agree to receive texts, {site.owner} may text you about your job and our
        services. Message frequency varies. Message and data rates may apply. Reply STOP to stop receiving texts, or HELP
        for help. You can also call or email us to opt out. See our <Link href="/terms">Terms</Link> for the full text
        message terms.
      </p>
      <p>
        <strong>
          We do not sell, rent or share your mobile number or text message opt-in with anyone else for their marketing.
          Text message opt-in data and consent are never shared with third parties or affiliates.
        </strong>
      </p>

      <h2>Who else sees your information</h2>
      <p>
        We use a small number of service providers to run this website and our customer messages (website hosting,
        customer records and text messaging). They only use your information to provide those services to us. We may
        also share information if the law requires it.
      </p>

      <h2>How we keep it safe</h2>
      <p>
        Your information is stored with our service providers, who use encryption in transit (HTTPS) and access controls.
        Only {site.owner} and the people who help run this business can see your records, and only to serve you. No
        method of storage or transmission is completely secure, but we take reasonable steps to protect your information.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep customer records for as long as we need them to serve you and keep our business records, then delete them.</p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the information we hold about you, or stop texts and calls, at any time.
        Contact us below.
      </p>

      <h2>Contact</h2>
      <p>
        {site.name}
        <br />
        {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
        <br />
        Phone: <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a>
        <br />
        Email: <a href={`mailto:${site.email.value}`}>{site.email.value}</a>
      </p>
    </LegalPage>
  );
}

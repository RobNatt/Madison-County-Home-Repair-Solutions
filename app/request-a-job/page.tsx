import type { Metadata } from "next";
import { JobForm } from "@/components/JobForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Request a Job"),
  description:
    "Send Rusty Wiseman the details of a repair, remodel or carpentry job in Ennis or Madison County, MT. Or text or call him directly, with photos.",
  alternates: { canonical: "/request-a-job" },
};

export default function RequestAJobPage() {
  return (
    <>
      <PageHero eyebrow="Request a job · Ennis, MT" title="Tell Rusty about the job.">
        <p>Texting is quickest. If you&apos;d rather fill in a form, use the one below, then text him a photo or two.</p>
      </PageHero>

      <section className="py-[72px] lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader
            title="What helps"
            intro={
              <ul className="space-y-3">
                <li>A photo of the problem, and one from a few steps back.</li>
                <li>Your town, and roughly where.</li>
                <li>Whether it&apos;s urgent or can wait for the season.</li>
              </ul>
            }
          />
          <div id="job-form">
            <JobForm />
          </div>
        </div>
      </section>
    </>
  );
}

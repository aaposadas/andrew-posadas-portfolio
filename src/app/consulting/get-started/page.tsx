import type { Metadata } from "next";
import PrintLink from "@/components/PrintLink";
import IntakeForm from "@/components/consulting/IntakeForm";
import { getConsultingPlan } from "@/lib/consulting";

export const metadata: Metadata = { title: "Project Request | Andrew Posadas", robots: { index: false, follow: false } };

export default async function GetStartedPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  const selectedPlan = getConsultingPlan(plan);
  return (
    <main className="print-frame">
      <div className="print-shell grid items-start gap-10 pt-9 pb-16 lg:grid-cols-[36%_1fr] lg:gap-[8%] lg:py-16">
        <header className="lg:sticky lg:top-10">
          <p className="print-label print-label--wide">Andrew Posadas Technology Consulting</p>
          <h1 className="print-title print-stroke print-stroke--short text-[clamp(3rem,5vw,5rem)]! text-balance">
            Tell me about your project.
          </h1>
          <p className="mb-4 max-w-[50ch] text-pretty leading-relaxed">
            I’ll review your request, confirm availability, and make sure the selected package fits before anything is billed.
          </p>
          <PrintLink href="/consulting" variant="rule">View Services</PrintLink>
        </header>
        <IntakeForm selectedPlan={selectedPlan?.slug} />
      </div>
    </main>
  );
}

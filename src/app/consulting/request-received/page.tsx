import type { Metadata } from "next";
import PrintLink from "@/components/PrintLink";

export const metadata: Metadata = {
  title: "Request Received | Andrew Posadas",
  robots: { index: false, follow: false },
};

export default function RequestReceivedPage() {
  return (
    <main className="print-frame">
      <section className="print-consulting-hero mx-auto flex min-h-[calc(100svh-11rem)] max-w-[1600px] flex-col justify-center text-center">
        <p className="print-label print-label--wide">Andrew Posadas Technology Consulting</p>
        <h1 className="print-title w-full print-stroke print-stroke--short text-balance">Request received.</h1>
        <div className="mx-auto w-full max-w-[56ch] space-y-4 text-pretty leading-relaxed">
          <p>Thanks for reaching out. I’ll review your project, confirm availability, and make sure the selected package fits before anything is billed.</p>
          <p>If the project is a good fit, the next step will be a project agreement outlining the exact scope and pricing.</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-4">
          <PrintLink href="/">Back to Home</PrintLink>
          <PrintLink href="/consulting" variant="rule">View Services</PrintLink>
        </div>
      </section>
    </main>
  );
}

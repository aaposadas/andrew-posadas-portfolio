import type { Metadata } from "next";
import PrintLink from "@/components/PrintLink";
import { consultingAvailability, consultingPlans } from "@/lib/consulting";

export const metadata: Metadata = {
  title: "Technology Consulting | Andrew Posadas",
  robots: { index: false, follow: false },
};

export default function ConsultingPage() {
  const availability = consultingAvailability;

  return (
    <main className="print-frame">
      <header className="print-consulting-hero mx-auto max-w-[1600px] text-center">
        <p className="print-label print-label--wide">Andrew Posadas Technology Consulting</p>
        <h1 className="print-title print-stroke print-stroke--short text-balance">
          Bridging people and technology.
        </h1>
        <p className="mx-auto max-w-[62ch] text-pretty text-[clamp(1rem,1.19vw,1.15rem)] leading-[1.65]">
          I love helping people and organizations bring their ideas to life.
          Drawing on years of experience in enterprise technology consulting,
          I help turn your vision into something real, so you can focus on what matters most to you.
        </p>
      </header>

      <section className="print-band print-edge--brush" aria-labelledby="availability-heading">
        <div data-reveal className="print-shell flex flex-wrap items-center justify-between gap-6 pt-9 pb-6">
          <div className="max-w-[60ch]">
            <p className="print-label">Current availability</p>
            <h2 id="availability-heading" className="print-heading my-3 text-balance text-[clamp(2rem,3vw,3rem)]!">
              Limited quarterly availability
            </h2>
            <p>To provide personal, hands-on support, I accept a limited number of new website and consulting clients each quarter.</p>
          </div>
          {availability.acceptingClients ? (
            <div>
              <p className="text-sm font-semibold">
                {availability.quarter} · {availability.reservedSpots} of {availability.totalSpots} project spots reserved
              </p>
              <progress
                className="mt-3 block h-2 w-full appearance-none bg-(--print-line-inverse) [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-(--print-paper) [&::-moz-progress-bar]:bg-(--print-paper)"
                aria-label="Project spots reserved"
                value={availability.reservedSpots}
                max={availability.totalSpots}
              />
            </div>
          ) : (
            <p>{availability.quarter} bookings are currently full.</p>
          )}
        </div>
      </section>

      <section className="print-shell pt-10" aria-labelledby="packages-heading">
        <header data-reveal>
          <p className="print-label text-(--print-red)">Service packages</p>
          <h2 id="packages-heading" className="print-heading mt-3 mb-8">Choose a starting point.</h2>
        </header>
        {consultingPlans.map((plan) => (
          <article data-reveal key={plan.slug} className="grid gap-6 border-t border-(--print-line) py-9 lg:grid-cols-[42%_1fr] lg:gap-[6%] lg:py-12">
            <div>
              <h3 className="print-heading text-[clamp(2rem,3.25vw,3.25rem)]!">{plan.name}</h3>
              <p className="mt-2 mb-6 text-lg italic text-(--print-red)">{plan.tagline}</p>
              {plan.consultation && (
                <div className="mb-5 space-y-1">
                  <p className="print-label">Start with a consultation</p>
                  <p className="text-sm line-through">Regular: {plan.consultation.regularPrice}</p>
                  <p className="font-bold">Founding Client Pricing: {plan.consultation.foundingPrice}</p>
                  <p className="max-w-[54ch] text-sm leading-relaxed">
                    Focused conversation, high-level review, and a clear next-step recommendation. {plan.consultation.credit}
                  </p>
                </div>
              )}
              {plan.regularPrice && <p className="text-sm line-through">Regular: {plan.regularPrice}</p>}
              {plan.foundingPrice ? (
                <>
                  <p className="my-1 text-pretty font-bold">Founding Client Pricing: {plan.foundingPrice}</p>
                  <p className="text-sm">Plus applicable sales tax.</p>
                  {plan.consultation && <p className="text-sm">Monthly service begins after the site is accepted.</p>}
                </>
              ) : <p className="font-bold">Custom fixed-price quote</p>}
            </div>
            <div className="max-w-[65ch]">
              <ul className="list-[square] space-y-2 pl-5 marker:text-(--print-red)">
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <p className="print-label mt-6 mb-2">Best for</p>
              <p className="text-pretty">{plan.bestFor}</p>
              {plan.scopeNote && <p className="mt-3 text-pretty text-sm leading-relaxed">{plan.scopeNote}</p>}
              <div className="mt-4">
                {availability.acceptingClients ? (
                  <PrintLink href={`/consulting/get-started?plan=${plan.slug}`} variant="rule">{plan.cta}</PrintLink>
                ) : <p>Bookings currently full</p>}
              </div>
            </div>
          </article>
        ))}
        <p className="border-t border-(--print-line) py-7 text-center text-sm">Andrew Posadas, d.b.a. Andrew Posadas Technology Consulting</p>
      </section>
    </main>
  );
}
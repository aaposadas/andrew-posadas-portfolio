import type { Metadata } from "next";
import PrintLink from "@/components/PrintLink";

export const metadata: Metadata = { title: "Page not found | Andrew Posadas" };

export default function NotFound() {
  return (
    <main className="print-frame">
      <section className="print-consulting-hero mx-auto flex min-h-[calc(100svh-11rem)] max-w-[1600px] flex-col items-center justify-center text-center">
        <p className="print-label print-label--wide">Error 404</p>
        <h1 className="print-title print-stroke print-stroke--short text-balance">Page not found.</h1>
        <p className="mb-8 text-pretty">The page you’re looking for has moved or doesn’t exist.</p>
        <PrintLink href="/">Back to Home</PrintLink>
      </section>
    </main>
  );
}

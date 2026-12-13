import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PrintLink from "@/components/PrintLink";

export const metadata: Metadata = { title: "About | Andrew Posadas" };

export default function About() {
  return (
    <main className="print-frame">
      <header className="relative mx-auto grid max-w-[1680px] items-center gap-y-4 pt-5 pb-8 md:grid-cols-[42%_58%] md:pt-0 lg:pb-12">
        <div className="relative z-10 px-(--print-gutter) md:pr-0 md:-mr-[9%] md:pt-[15%] md:pb-4">
          <p className="print-label print-label--wide">About Andrew Posadas</p>
          <h1 className="print-title print-stroke print-stroke--short text-balance">
            Working with real people.
          </h1>
          <p className="max-w-[46ch] md:pr-8 text-pretty leading-relaxed">
            A goal of mine is that in every project, I connect with the very real
            people affected by the work. I am continuously striving to bridge the
            gap between the sometimes intimidating world of technology and people
            with ambitions and dreams they want to see fulfilled.
          </p>
        </div>
        <div className="overflow-clip">
          <Image
            src="/portfolio/family-slate.webp"
            alt="Andrew Posadas with his wife and daughter"
            width={1800}
            height={1332}
            sizes="(min-width: 1680px) 975px, (min-width: 768px) 58vw, 110vw"
            preload
            className="ml-[-10%] h-auto w-[110%] max-w-none md:ml-0 md:w-full"
          />
        </div>
      </header>

      <section className="print-shell print-note py-[clamp(2.5rem,5vw,5rem)]!">
        <div>
          <p className="print-label mb-3">What matters to me</p>
          <h2 className="print-heading print-stroke">Family, integrity, and compassion.</h2>
        </div>
        <p>
          My family is the most important relationship in my life. I am blessed
          with a great wife and amazing daughter, as well as a close relationship
          with my parents, who instilled in me values like compassion and
          integrity from an early age. My hope is to bring those values into the
          professional and technological world and be an example through my work.
          Whatever my career may bring, I have promised to always take a human
          approach to technology and put empathy and collaboration over returns
          and processes.
        </p>
      </section>

      <blockquote className="print-band print-edge--brush bg-[#3e5866]! bg-blend-soft-light">
        <div className="print-shell py-8 lg:py-12">
          <p className="mx-auto max-w-[42ch] text-center font-(family-name:--print-display) text-[clamp(1.8rem,3.3vw,3.5rem)] leading-[1.1] text-balance">
                         “I love moments of connection and relationship, where we
            are able to see each other as people and work together toward an end
            goal.”
          </p>
        </div>
      </blockquote>

      <section className="print-shell print-note py-[clamp(2.5rem,5vw,5rem)]!">
        <div>
          <p className="print-label mb-3">Where it started</p>
          <h2 className="print-heading print-stroke">Helping people make technology work.</h2>
        </div>
        <div>
          <p>
            I remember as a teenager, I would help friends with their websites, and
            growing up with first-generation Hispanic parents, I became family tech
            support. It has always been a part of me to help others with technology
            and bridge the gaps so that people are not limited to what they
            currently know. I think technology should be and can be accessible to
            anyone.
          </p>
          <p>
            During my time serving as IT Manager at Christ Mission College, I
            received the necessary foundational training to establish my career as
            an IT expert. Now, after four years of consulting and providing support
            at an enterprise level, it is my goal to continue making technology feel
            approachable and empowering.
          </p>
        </div>
      </section>

      <section className="bg-(--print-sand)">
        <div className="print-shell py-14">
          <p className="print-label print-section-label after:border-[#537180]">Next step</p>
          <h2 className="print-heading text-balance">Learn more about my experience.</h2>
          <div className="print-actions">
            <PrintLink href="/experience" variant="rule">Explore my experience</PrintLink>
            <a href="https://www.linkedin.com/in/andrew-posadas-644065142/" target="_blank" rel="noopener noreferrer" className="print-link print-link--rule">
              LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <PrintLink href="/contact">Get in touch</PrintLink>
          </div>
        </div>
      </section>
    </main>
  );
}
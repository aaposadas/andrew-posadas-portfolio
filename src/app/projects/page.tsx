import PrintCollage from "@/components/PrintCollage";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PrintLink from "@/components/PrintLink";
import { brandonToJapan, temploSiloe } from "@/lib/featuredWebsites";

export const metadata: Metadata = { title: "Projects | Andrew Posadas" };

type Project = {
  title: string;
  description: string;
  href: string;
  tags: string[];
};

const spreads = {
  left: {
    heading: "pr-(--print-gutter) text-right",
    frame: "w-[85%]",
    sizes: "(min-width: 1600px) 1360px, 85vw",
  },
  center: {
    heading: "text-center",
    frame: "mx-auto w-[89%]",
    sizes: "(min-width: 1600px) 1424px, 89vw",
  },
};

type Website = Project & { image: string; layout: keyof typeof spreads };

const websites: Website[] = [
  {
    ...temploSiloe,
    description:
      "I built Templo Siloé’s first-visit guide around the questions families ask before Sunday. They can find service times, get directions and see what to expect during worship in English or Spanish.",
    tags: ["English & Spanish", "Visitor guide", "Online giving"],
    layout: "left",
  },
  {
    ...brandonToJapan,
    description:
      "Brandon can now share updates with his supporters on his own schedule. I built a private editor where he can sign in, write a newsletter and publish it on his site like a blog post.",
    tags: ["Newsletter publishing", "Authentication", "Supabase"],
    layout: "center",
  },
];

const applications: Project[] = [
  {
    title: "Catfe",
    description:
      "I gave Catfe customers a choice at checkout. They can pay through Stripe as a guest or create an account to keep track of past orders.",
    href: "https://github.com/aaposadas/stripe-estore-app",
    tags: ["Guest checkout", "Stripe", "SvelteKit", "PostgreSQL"],
  },
  {
    title: "BookInventory",
    description:
      "Typing in every title and author gets old fast. I connected BookInventory to Google Books so you can add a book to your collection with just its ISBN.",
    href: "https://github.com/aaposadas/book-inventory-app",
    tags: ["ISBN lookup", "Google Books", "Angular", "ASP.NET Core"],
  },
  {
    title: "Andrew Was Here",
    description:
      "I connected my blog to Contentful so I can write and publish in one place. Next.js turns each post into a page without me having to touch the code.",
    href: "https://github.com/aaposadas/andrew-was-here-blog",
    tags: ["Blog publishing", "Contentful", "Next.js"],
  },
];

function SiteCaption({ title, description, tags, href, inset = false }: Project & { inset?: boolean }) {
  return (
    <div className={`mt-5 flex flex-col gap-3 px-(--print-gutter) md:mt-7 md:flex-row md:items-start md:justify-between md:gap-10 ${inset ? "md:pl-[15%]" : ""}`}>
      <div>
        <p className="max-w-[56ch] text-pretty">
          {description}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm italic text-(--print-red)" aria-label={`${title} project tags`}>
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer"
        aria-label={`Visit site: ${title} (opens in a new tab)`}
        className="print-link print-link--rule shrink-0 self-end md:self-start">
        Visit site <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <main className="print-frame">
      <h1 className="sr-only">Selected projects</h1>
      <a href="#applications" className="sr-only focus:not-sr-only">Skip to applications</a>
      <div className="mx-auto max-w-[1600px] pb-12">
        <article data-website className="pt-10 pb-8 md:pt-16" aria-labelledby="college-title">
          <h2 id="college-title" className="print-title ml-[5.5%] mb-[.14em]! text-[min(9vw,7.3rem)]!">
            Christ Mission College
          </h2>
          <div className="flex justify-end">
            <div data-thumbnail="paper" className="w-[85%] overflow-hidden">
              <Image
                data-reveal="right"
                data-entrance="scroll"
                src="/portfolio/cmctx-home.webp"
                alt="Christ Mission College homepage"
                width={1440}
                height={804}
                sizes="(min-width: 1600px) 1360px, 85vw"
                preload
                className="w-full mix-blend-multiply"
              />
            </div>
          </div>
          <SiteCaption
            inset
            title="Christ Mission College"
            description="I set up Sanity so college staff can update a profile photo or replace the course catalog without waiting on a developer. It’s a lightweight alternative for teams who want to leave WordPress but keep editing their own content."
            tags={["Sanity CMS", "WordPress alternative", "Next.js"]}
            href="https://cmctx.edu"
          />
        </article>
        {websites.map((project) => {
          const spread = spreads[project.layout];
          return (
            <article data-website key={project.href} className="py-10 md:py-16">
              <h2 className={`print-title mb-[.14em]! text-[min(10vw,7.3rem)]! ${spread.heading}`}>
                {project.title}
              </h2>
              <div data-thumbnail="paper" className={`relative overflow-hidden ${spread.frame}`}>
                <Image
                  data-reveal="left"
                  data-entrance="scroll"
                  src={project.image}
                  alt={`${project.title} homepage`}
                  width={1344}
                  height={790}
                  sizes={spread.sizes}
                  className="w-full mix-blend-multiply"
                />
              </div>
              <SiteCaption {...project} />
            </article>
          );
        })}
      </div>
      <section id="applications" className="print-band print-edge--brush">
        <div className="print-shell pt-12 pb-6 md:pt-16">
          <h2 className="print-heading print-stroke">Applications</h2>
          <div className="mt-3 divide-y divide-(--print-line-inverse)/40">
            {applications.map(({ title, description, tags, href }) => (
              <article data-reveal key={href} className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[1fr_auto] md:py-10">
                <div>
                  <h3 className="print-heading text-[clamp(1.85rem,3vw,2.75rem)]! leading-tight!">{title}</h3>
                  <p className="mt-2 max-w-[60ch] text-pretty">{description}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm italic text-(--print-sand)" aria-label={`${title} project tags`}>
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <a href={href} target="_blank" rel="noopener noreferrer"
                  className="print-link print-link--rule self-start justify-self-end"
                  aria-label={`View on GitHub: ${title} (opens in a new tab)`}>
                  View on GitHub <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1600px] min-[721px]:grid min-[721px]:grid-cols-[44%_50%] min-[721px]:items-center">
        <div data-reveal className="px-[6%] pt-9 min-[721px]:py-8 min-[721px]:pr-0 min-[721px]:pl-[18%]">
          <h2 className="print-heading mb-5 max-w-[10ch] text-[min(13vw,5.125rem)]! text-balance min-[721px]:mb-7 min-[721px]:text-[min(5.7vw,5.125rem)]!">Have a project in mind?</h2>
          <PrintLink href="/contact">Get in touch</PrintLink>
        </div>
        <PrintCollage
          scene="cactus"
          className="aspect-[1440/1024] w-full self-end mix-blend-multiply"
        />
      </section>
    </main>
  );
}
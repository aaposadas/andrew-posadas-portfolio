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
    crop: "-mt-[7.8%] w-full",
    sizes: "(min-width: 1600px) 1360px, 85vw",
  },
  center: {
    heading: "text-center",
    frame: "mx-auto w-[89%]",
    crop: "-mt-[11%] -ml-[3.2%] w-[106.4%]",
    sizes: "(min-width: 1600px) 1520px, 95vw",
  },
};

type Website = Project & { image: string; layout: keyof typeof spreads };

const websites: Website[] = [
  {
    ...temploSiloe,
    description:
      "A welcoming bilingual church presence that makes worship, prayer, family ministry, giving, and planning a visit easy to discover.",
    tags: ["Bilingual", "Community", "Giving", "Responsive"],
    layout: "left",
  },
  {
    ...brandonToJapan,
    description:
      "A warm, editorial home for Brandon Carrasco’s journey to Japan—bringing updates, prayer needs, and partnership opportunities into one clear experience.",
    tags: ["Storytelling", "Newsletter", "Support", "Mobile-first"],
    layout: "center",
  },
];

const applications: Project[] = [
  {
    title: "Catfe",
    description:
      "An e-commerce experience with payment processing, authentication, and a polished product-first interface.",
    href: "https://github.com/aaposadas/stripe-estore-app",
    tags: ["Svelte 5", "PostgreSQL", "Stripe API", "Auth"],
  },
  {
    title: "BookInventory",
    description:
      "A full-stack catalog and inventory system with Google Books discovery and user authentication.",
    href: "https://github.com/aaposadas/book-inventory-app",
    tags: ["Angular 19", "ASP.NET Core", "MongoDB", "Google Books"],
  },
  {
    title: "Andrew Was Here",
    description:
      "A modern CMS-powered blog that pairs expressive motion with a flexible editorial workflow.",
    href: "https://github.com/aaposadas/andrew-was-here-blog",
    tags: ["Next.js", "Tailwind CSS", "Contentful", "Lottie"],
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
          <h2 id="college-title" className="print-title relative z-10 ml-[5.5%] mb-[-.32em]! text-[min(9vw,7.3rem)]!">
            Christ Mission College
          </h2>
          <div className="flex justify-end">
            <div data-thumbnail="paper" className="aspect-[2.1] w-[85%] overflow-hidden">
              <Image
                data-reveal="right"
                data-entrance="scroll"
                src="/portfolio/cmctx-home.webp"
                alt="Christ Mission College homepage"
                width={1440}
                height={804}
                sizes="(min-width: 1600px) 1360px, 85vw"
                preload
                className="-mt-[8.2%] w-full mix-blend-multiply"
              />
            </div>
          </div>
          <SiteCaption
            inset
            title="Christ Mission College"
            description="Prospective students can explore degree programs, check admission requirements, and find out how to apply."
            tags={["Higher education", "Next.js", "Tailwind CSS"]}
            href="https://cmctx.edu"
          />
        </article>
        {websites.map((project) => {
          const spread = spreads[project.layout];
          return (
            <article data-website key={project.href} className="py-10 md:py-16">
              <h2 className={`print-title relative z-10 mb-[-.29em]! text-[min(10vw,7.3rem)]! ${spread.heading}`}>
                {project.title}
              </h2>
              <div data-thumbnail="paper" className={`relative aspect-[2.1] overflow-hidden ${spread.frame}`}>
                <Image
                  data-reveal="left"
                  data-entrance="scroll"
                  src={project.image}
                  alt={`${project.title} homepage`}
                  width={1344}
                  height={790}
                  sizes={spread.sizes}
                  className={`max-w-none mix-blend-multiply ${spread.crop}`}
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
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm italic text-(--print-sand)" aria-label={`${title} technologies`}>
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
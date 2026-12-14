import PrintCollage from "@/components/PrintCollage";
import type { Metadata } from "next";
import PrintLink from "@/components/PrintLink";

export const metadata: Metadata = { title: "Experience | Andrew Posadas" };

const certifications = [
  {
    name: "Azure Administrator Associate",
    provider: "Microsoft",
    featured: true,
  },
  { name: "Azure Fundamentals", provider: "Microsoft" },
  { name: "Power Platform Fundamentals", provider: "Microsoft" },
  { name: "CompTIA Network+", provider: "CompTIA" },
  { name: "CompTIA A+", provider: "CompTIA" },
];

const roles = [
  {
    year: "2026",
    marker: "left-[82%] top-[17%]",
    dates: "Jan 2026 - Present",
    location: "Kansas City, MO · Remote",
    company: "Valorem Reply",
    title: "Technical Analyst III",
    highlights: [
      "Lead root-cause investigations with engineering to deliver long-term fixes across Angular and ASP.NET applications.",
      "Build full-stack fixes for support-driven defects across the front end and backend APIs.",
      "Develop AI-powered automation, including intelligent agents and MCP integrations, to improve support workflows.",
    ],
  },
  {
    year: "2022",
    marker: "left-[49%] top-[47%]",
    dates: "Apr 2022 - Jan 2026",
    location: "Kansas City, MO · Remote",
    company: "Valorem Reply",
    title: "Technical Analyst II",
    highlights: [
      "Managed an average of 80 Zendesk tickets each week for Microsoft platform projects while coordinating with project managers, developers, and engineers.",
      "Used SQL and Angular and ASP.NET code analysis to identify root causes and speed up bug resolution.",
      "Built Zendesk and Power BI reporting and maintained Azure DevOps escalation tracking for clearer project visibility.",
    ],
  },
  {
    year: "2016",
    marker: "left-[16%] top-[72%]",
    dates: "May 2016 - Apr 2022",
    location: "San Antonio, TX",
    company: "Christ Mission College",
    title: "IT Manager",
    highlights: [
      "Established IT manuals, procedures, and security practices for a 40 to 50 person staff and student community.",
      "Led Office 365 and Microsoft 365 adoption and improved the organization's network infrastructure and connectivity.",
      "Maintained a fleet of about 20 devices, including patching, security, and hardware upkeep.",
    ],
  },
];

export default function Experience() {
  return (
    <main className="print-frame">
      <header className="print-shell grid items-center gap-[30px] pt-[34px] pb-[50px] md:grid-cols-[46%_54%] md:gap-0 md:pt-14 md:pb-[70px]">
        <div>
          <p className="print-label print-label--wide">Professional experience</p>
          <h1 className="print-title text-balance">Experience built around people and technology.</h1>
          <p className="max-w-[52ch] text-pretty">Over ten years in technology have taken me from IT leadership to enterprise support, full-stack troubleshooting, cloud systems, and practical AI automation.</p>
          <p className="mt-5 text-sm font-semibold">
            Currently: {roles[0].title} at {roles[0].company}
          </p>
        </div>
        <nav aria-label="Jump to a role by start year" className="relative isolate mt-5 aspect-[720/510] md:mt-0">
          <div className="absolute -inset-x-[1%] -top-[7%] -bottom-[10%] -z-20">
            <PrintCollage scene="trail" className="h-full w-full" />
          </div>
          <div aria-hidden="true" className="print-trail absolute inset-0 -z-10 bg-[url('/portfolio/career-trail.svg')] bg-contain bg-no-repeat" />
          {roles.toReversed().map((role) => (
            <a
              key={role.year}
              href={`#role-${role.year}`}
              aria-label={`${role.year}: ${role.title} at ${role.company}`}
              className={`group absolute grid size-11 -translate-1/2 place-items-center ${role.marker}`}
            >
              <span className="size-4 rotate-3 bg-(--print-red) ring-4 ring-(--print-paper) group-hover:bg-(--print-ink)" />
              <span className="absolute top-[80%] left-1/2 -translate-x-1/2 whitespace-nowrap bg-(--print-paper) px-1 font-(family-name:--print-display) text-[clamp(1.25rem,2.7vw,2.6rem)] leading-none group-hover:underline">{role.year}</span>
            </a>
          ))}
        </nav>
      </header>

      <section className="bg-(--print-sand) py-10">
        <div data-reveal className="print-shell">
          <p className="print-label text-(--print-red)">Professional snapshot</p>
          <h2 className="print-heading mt-3 text-balance">Bridging support, engineering, and AI.</h2>
          <div className="mt-6 grid gap-5 text-pretty md:grid-cols-2 md:gap-12">
            <p>
              My work sits at the point where people&apos;s needs meet the systems
              behind them. I translate complex issues into clear next steps,
              partner with engineering on long-term fixes, and keep the end-user
              perspective present in technical decisions.
            </p>
            <p>
              Today, that includes investigating issues across Angular and ASP.NET
              applications, building support-driven fixes, and applying AI agents
              and MCP integrations to make support work more effective. Earlier
              IT leadership experience gave me a durable foundation in
              infrastructure, Microsoft 365, security, and the day-to-day
              technology an organization depends on.
            </p>
          </div>
        </div>
      </section>

      <section className="print-shell py-12">
        <header data-reveal>
          <p className="print-label print-section-label">Career timeline</p>
          <h2 className="print-heading mt-6 text-balance">A path built through real responsibility.</h2>
          <p className="max-w-[65ch] text-pretty">From leading day-to-day IT operations to resolving complex product issues and building better support systems.</p>
        </header>
        <ol className="mt-10 space-y-10">
          {roles.map((role) => (
            <li data-reveal id={`role-${role.year}`} key={role.year} className="grid scroll-mt-8 gap-4 md:grid-cols-[1fr_2fr_3fr] md:gap-6">
              <span aria-hidden="true" className="hidden font-(family-name:--print-display) text-[clamp(2rem,5vw,5rem)] leading-none text-(--print-red) md:block">{role.year}</span>
              <div>
                <p className="print-label">{role.dates}</p>
                <h3 className="mt-2 text-balance">{role.title}</h3>
                <p className="mt-3 font-semibold">{role.company}</p>
                <p className="text-sm">{role.location}</p>
              </div>
              <ul className="max-w-[66ch] list-disc space-y-3 pl-5 text-pretty marker:text-(--print-red)">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <div className="print-edge--ridge" aria-hidden="true" />
      <section className="print-band print-edge--brush">
        <div data-reveal className="print-shell grid gap-8 py-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <p className="print-label">Credentials &amp; education</p>
            <h2 className="print-heading print-stroke mt-4 text-balance">A foundation that keeps growing.</h2>
            <p className="max-w-[51ch] text-pretty">Certifications in cloud, Microsoft platforms, networking, and IT support complement hands-on experience.</p>
          </div>
          <div>
            <h3 className="print-label print-section-label">Certifications</h3>
            <ul className="mt-4 space-y-3">
              {certifications.map(({ name, provider, featured }) => (
                <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className={featured ? "font-bold" : undefined}>{name}</span>
                  <span className="text-sm italic">{provider}</span>
                </li>
              ))}
            </ul>
            <h3 className="print-label print-section-label mt-8">Education</h3>
            <p className="mt-4 font-semibold">Bachelor in Church Ministries</p>
            <p>Christ Mission College</p>
            <p className="text-sm">San Antonio, TX · May 2017</p>
          </div>
        </div>
      </section>

      <section>
        <div data-reveal className="print-shell pt-8 pb-16">
          <p className="print-label print-section-label">Next step</p>
          <h2 className="print-heading text-balance">Let’s keep the conversation going.</h2>
          <p className="text-pretty">Explore the work I’ve built, or get in touch if you think my background could be a fit for your team.</p>
          <div className="print-actions">
            <PrintLink href="/projects" variant="rule">View selected work</PrintLink>
            <PrintLink href="/contact">Get in touch</PrintLink>
          </div>
        </div>
      </section>
    </main>
  );
}
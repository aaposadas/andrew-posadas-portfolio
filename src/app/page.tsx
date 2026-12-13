import Image from "next/image";
import Link from "next/link";
import HeroChat from "@/components/home/HeroChat";
import PrintLink from "@/components/PrintLink";
import HomeScrollReset from "@/components/home/HomeScrollReset";

const metrics = [
  { value: "10+", label: "Years in technology" },
  { value: "4+", label: "Years in enterprise consulting" },
  { value: "5", label: "Technical credentials" },
];

const technologies = [
  "Next.js",
  "React",
  "Svelte",
  "Angular",
  ".NET",
  "Tailwind CSS",
  "Vercel",
  "Azure",
  "Supabase",
  "Microsoft SQL Server",
  "PostgreSQL",
  "MongoDB",
  "Microsoft 365",
  "Stripe",
  "Contentful",
  "Zendesk",
  "OpenAI",
  "Claude",
];

const featuredProjects = [
  {
    title: "Templo Siloé",
    eyebrow: "Ozona, Texas",
    description:
      "I built Templo Siloé’s website in English and Spanish so families can plan a visit, learn about the church, and find out how to get involved.",
    href: "https://templosiloe.org",
    image: "/portfolio/templosiloe-home.webp",
  },
  {
    title: "Brandon to Japan",
    eyebrow: "Missionary support",
    description:
      "I built this site for Brandon Carrasco so people could follow his journey to Japan, stay updated, and support his ministry.",
    href: "https://brandontojapan.org",
    image: "/portfolio/brandontojapan-home.webp",
  },
];

export default function Home() {
  return (
    <main className="px-4 sm:px-6">
      <HomeScrollReset />
      <section className="print-frame print-hero-frame -mx-4 sm:-mx-6">
        <div className="print-shell print-hero">
          <div className="print-hero-copy">
            <div>
              <p className="print-label print-label--wide">
                Andrew Posadas · IT Consultant &amp; Software Developer
              </p>
              <h1 className="print-title print-stroke print-stroke--short">
                <span>A human approach</span>{" "}<span>to technology.</span>
              </h1>
              <p className="print-intro">
                I’m an IT consultant and software developer who enjoys helping people make better use of technology.
              </p>
            </div>

            <div className="print-actions">
              <PrintLink href="/contact">
                Get in touch
              </PrintLink>
            </div>
          </div>
        </div>
        <div className="print-hero-artwork">
          <Image
            className="print-hero-scene"
            src="/portfolio/hero-scene-brush-blue.webp"
            alt="Andrew Posadas against a West Texas landscape"
            width={1672}
            height={660}
            preload
            sizes="(max-width: 720px) 175vw, 100vw"
          />
        </div>
      </section>

      <section id="strengths" aria-label="Professional strengths" className="print-frame print-strengths print-edge--ridge -mx-4 scroll-mt-8 sm:-mx-6">
        <div className="print-shell print-note">
          <h2 className="print-heading print-stroke">I like figuring out why something isn’t working.</h2>
          <div>
            <p>
              Sometimes the hardest part is knowing what questions to ask.
              One of my favorite parts of consulting is getting to know the people
              I work with and learning how they do their jobs.
            </p>
            <p>
              My background is in IT support and cloud systems. I also write
              software and build websites for businesses and nonprofits.
            </p>
            <PrintLink href="/about" variant="rule">More about me</PrintLink>
          </div>
        </div>
      </section>

      <section className="print-frame -mx-4 sm:-mx-6" aria-labelledby="experience-title">
        <div className="print-band print-edge--brush">
          <div className="print-shell print-experience">
            <header>
              <p className="print-label">Experience at a glance</p>
              <h2 id="experience-title" className="print-heading print-stroke">A foundation built over time</h2>
              <p>I’ve spent over a decade working in technology, including leading IT at Christ Mission College and supporting enterprise clients at Valorem Reply.</p>
              <PrintLink href="/experience" variant="rule">Explore my experience</PrintLink>
            </header>
            <dl>
              {metrics.map(({ label, value }) => (
                <div key={label}>
                  <dt className="print-label">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="print-shell print-tools">
          <h3 className="print-label">Tools &amp; platforms</h3>
          <ul>
            {technologies.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="print-frame print-work-landscape -mx-4 sm:-mx-6">
        <div className="print-shell print-work">
          <header className="print-work-heading">
            <p className="print-label print-label--wide print-section-label">Selected work</p>
            <h2 id="work-title" className="print-heading print-stroke">Websites I’ve built</h2>
            <PrintLink href="/projects" variant="rule">View all projects</PrintLink>
          </header>
          <div className="print-projects">
            {featuredProjects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="print-project"
                aria-label={`Visit site: ${project.title} (opens in a new tab)`}
              >
                <div className="print-laptop">
                  <Image
                    src={project.image}
                    alt=""
                    width={1344}
                    height={790}
                    unoptimized
                  />
                </div>
                <p className="print-label">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p className="print-project-description">{project.description}</p>
                <span className="print-link print-link--rule">
                  Visit site
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 15 15 3M4 3h11v11" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" aria-labelledby="approach-title" className="print-frame print-approach -mx-4 sm:-mx-6">
        <div className="print-shell print-approach-columns">
          <p className="print-label print-section-label">How I work</p>
          <header>
            <h2 id="approach-title" className="print-heading print-stroke">
              Good technology starts with listening.
            </h2>
          </header>
          <div className="print-approach-copy">
            <p>
              I like to understand what someone is trying to accomplish before
              recommending a solution. Sometimes that means building something
              new. Other times, it means making better use of what’s already there.
            </p>
          </div>
        </div>
      </section>

      <section
        id="assistant"
        aria-labelledby="assistant-title"
        className="print-frame print-band print-edge--brush print-assistant -mx-4 sm:-mx-6"
      >
        <div className="print-shell print-assistant-layout">
          <header>
            <p className="print-label print-label--wide">Interactive example</p>
            <h2 id="assistant-title" className="print-heading print-stroke">
              Ask about the work behind this site.
            </h2>
            <p>I built this assistant using the OpenAI API. You can ask it about my experience, the projects I’ve worked on, or how I built this site.</p>
          </header>
          <HeroChat />
        </div>
      </section>

      <section id="connect" aria-labelledby="connect-title" className="print-frame print-connect -mx-4 sm:-mx-6">
        <div className="print-shell print-connect-layout">
          <div>
            <p className="print-label print-label--wide">Let’s connect</p>
            <h2 id="connect-title" className="print-heading">Have something in mind?</h2>
            <p>If you have a project in mind or just want to talk through an idea, I’d be glad to hear from you.</p>
          </div>
          <PrintLink href="/contact">Get in touch</PrintLink>
        </div>
      </section>
    </main>
  );
}
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const external = { target: "_blank", rel: "noreferrer" } as const;

export function ProjectCaseStudy({ project }: { project: Project }) {
  const current = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(current + 1) % projects.length];
  const gallery = project.gallery ?? [{ src: project.image, alt: project.imageAlt, caption: "The finished dashboard brings the main questions, KPIs, and supporting evidence into one view." }];

  return <>
    <SiteHeader />
    <main id="main" className="caseStudy">
      <section className="shell caseHero">
        <a className="backLink" href="/#work">← All projects</a>
        <p className="eyebrow">{project.eyebrow}</p>
        <h1>{project.title}</h1>
        <p className="caseSubtitle">{project.subtitle}</p>
        <div className="caseActions">
          {project.dashboard && <a className="button primary" href={project.dashboard} {...external}>View live dashboard ↗</a>}
          {project.github && <a className="button secondary" href={project.github} {...external}>Explore the code ↗</a>}
        </div>
      </section>

      <section className="shell showcase">
        <img src={project.image} alt={project.imageAlt} />
      </section>

      <section className="shell caseIntro">
        <div><p className="sectionLabel">Project overview</p><h2>{project.summary}</h2></div>
        <aside><p className="sectionLabel">Toolkit</p><div className="caseTools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></aside>
      </section>

      <section className="caseFacts"><div className="shell factGrid">{project.facts.map((fact) => <article key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></article>)}</div></section>

      <section className="shell storyGrid">
        <article className="storyLead"><p className="sectionLabel">01 · The purpose</p><h2>Starting with the decision, not the chart.</h2><p>{project.purpose}</p></article>
        <article><p className="sectionLabel">02 · My approach</p><ol>{project.approach.map((step) => <li key={step}>{step}</li>)}</ol></article>
      </section>

      <section className="insightSection"><div className="shell">
        <header className="sectionHeading"><p className="sectionLabel">03 · What the data said</p><h2>Key insights</h2></header>
        <div className="insightGrid">{project.insights.map((insight, index) => <article key={insight}><span>{String(index + 1).padStart(2, "0")}</span><p>{insight}</p></article>)}</div>
      </div></section>

      <section className={`shell gallery ${gallery.length === 1 ? "gallerySingle" : ""}`}>
        {gallery.map((image) => <figure key={image.src}><img src={image.src} alt={image.alt} /><figcaption>{image.caption}</figcaption></figure>)}
      </section>

      <section className="shell outcomeGrid">
        <article><p className="sectionLabel">04 · Impact</p><h2>From finding to action</h2><p>{project.impact}</p></article>
        <article className="learned"><p className="sectionLabel">What I learned</p><p>{project.learned}</p></article>
      </section>

      <section className="nextProject"><div className="shell"><p className="sectionLabel">Continue exploring</p><a href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.title}</strong><i>→</i></a></div></section>
    </main>
    <SiteFooter />
  </>;
}

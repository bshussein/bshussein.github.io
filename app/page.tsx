import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { projects } from "./data/projects";

const external = { target: "_blank", rel: "noreferrer" } as const;
const skills = ["SQL", "Python", "Tableau", "Power BI", "Excel", "PostgreSQL", "MySQL", "Pandas", "Data cleaning", "Dashboard design", "ETL workflows", "Git & GitHub"];

export default function Home() {
  return <>
    <SiteHeader />
    <main id="main">
      <section className="shell hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">Data analyst · Software engineering background</p>
          <h1>I turn complex data into stories people can <em>use.</em></h1>
          <p className="intro">Hi, I’m Bander. I combine analytical thinking, software engineering, and a background in community health to build trustworthy dashboards, reports, and data workflows.</p>
          <div className="actions">
            <a className="button primary" href="#work">See my projects ↓</a>
            <a className="button secondary" href="/Bander-Hussein-Resume.pdf" target="_blank" rel="noreferrer">View resume ↗</a>
          </div>
          <div className="socialRow" aria-label="Social profiles">
            <a href="https://public.tableau.com/app/profile/bander.hussein/vizzes" {...external}><img src="/assets/tableau-mark.png" alt="" /><span>Tableau</span></a>
            <a href="https://github.com/bshussein" {...external}><img src="/assets/github-mark.png" alt="" /><span>GitHub</span></a>
            <a className="linkedinMark" href="https://www.linkedin.com/in/bander-hu/" {...external}><b>in</b><span>LinkedIn</span></a>
          </div>
        </div>
        <aside className="heroPortrait">
          <div className="portraitFrame"><img src="/bander-hussein.jpg" alt="Bander Hussein" /></div>
          <div className="portraitNote"><span>Based in Fairfax, Virginia</span><strong>Open to data analyst, BI &amp; data engineering roles</strong></div>
        </aside>
      </section>

      <section className="proof"><div className="shell proofGrid">
        <article><span className="proofNumber">01</span><div><strong>Reporting Automation</strong><p>Python and Excel workflows at Carahsoft</p></div></article>
        <article><span className="proofNumber">02</span><div><strong>Technical Leadership</strong><p>Healthcare software and analytics at UCI</p></div></article>
        <article><span className="proofNumber">03</span><div><strong>End-to-End Analytics</strong><p>SQL, Python, Tableau, and business storytelling</p></div></article>
      </div></section>

      <section className="shell about" id="about">
        <div className="aboutTitle"><p className="sectionLabel">About me</p><h2>The person behind the analysis.</h2></div>
        <div className="aboutBody">
          <p className="lead">My route into data has not been one straight line—and that is one of my strengths.</p>
          <p>I began in community health, where I learned to think about the people and decisions behind every number. Graduate study in software engineering gave me a stronger technical foundation for structuring data, building systems, and solving ambiguous problems.</p>
          <p>Now I bring those perspectives together. I enjoy finding the signal in messy information, designing a clear way to communicate it, and leaving the underlying work more reliable than I found it.</p>
          <div className="values"><span>Curious by nature</span><span>Careful with details</span><span>Clear in communication</span></div>
        </div>
      </section>

      <section className="work" id="work"><div className="shell">
        <header className="sectionHeading split"><div><p className="sectionLabel">Selected work</p><h2>Projects with a question at the center.</h2></div><p>Each case study shows more than a final chart: the purpose, process, findings, and decisions the analysis can support.</p></header>
        <div className="projectGrid">{projects.map((project, index) => <a className="projectCard" href={`/projects/${project.slug}`} key={project.slug}>
          <div className={`projectImage ${project.slug === "world-life-expectancy" ? "sqlCover" : ""}`}>
            {project.slug === "world-life-expectancy" ? <div className="editorialCover">
              <div className="editorialCopy"><p>SQL · GLOBAL HEALTH</p><h4>What shapes<br/><em>life expectancy?</em></h4><span>15 years of country-level data</span></div>
              <div className="globeGraphic" aria-hidden="true"><div className="globeGrid"/><i className="dataDot d1"/><i className="dataDot d2"/><i className="dataDot d3"/><i className="dataDot d4"/><div className="trend"><b/><b/><b/><b/><b/></div></div>
              <div className="coverBadge">SQL<br/>CASE<br/>STUDY</div>
            </div> : <img src={project.image} alt={project.imageAlt} />}
            <span className="projectNumber">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="projectBody"><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.summary}</p><div className="projectBottom"><div>{project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}</div><strong>Read case study →</strong></div></div>
        </a>)}</div>
      </div></section>

      <section className="shell experience" id="experience">
        <header className="sectionHeading"><p className="sectionLabel">Experience</p><h2>Where analysis meets real work.</h2></header>
        <div className="timeline">
          <article><span className="date">2025</span><div><p>UCI Sue &amp; Bill Gross School of Nursing</p><h3>Software Engineer Lead</h3><small>Led a team building a cloud healthcare application. I shaped backend data and reporting workflows and built Tableau dashboards to make patient-engagement information easier to understand.</small></div></article>
          <article><span className="date">2024</span><div><p>Carahsoft Technology Group</p><h3>Market Research Analyst</h3><small>Automated recurring Python and Excel reporting, reducing turnaround time by 20–25% while improving consistency for market-intelligence work.</small></div></article>
        </div>
      </section>

      <section className="educationSection"><div className="shell">
        <header className="sectionHeading"><p className="sectionLabel">Education</p><h2>Two fields. One useful perspective.</h2></header>
        <div className="educationGrid">
          <article><div className="schoolLogo uci"><img src="/assets/uci-logo.png" alt="University of California, Irvine" /></div><div><span>2025 · GPA 3.96</span><h3>Master of Software Engineering</h3><p>University of California, Irvine</p></div></article>
          <article><div className="schoolLogo mason"><img src="/assets/george-mason-logo.png" alt="George Mason University" /></div><div><span>2022 · GPA 3.89</span><h3>B.S. Community Health</h3><p>George Mason University</p></div></article>
        </div>
      </div></section>

      <section className="shell toolkit">
        <div><p className="sectionLabel">Toolkit</p><h2>Tools I use to move from raw data to a useful answer.</h2></div>
        <div className="skillGrid">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>

      <section className="contact" id="contact"><div className="shell contactInner">
        <p className="sectionLabel">Let’s connect</p>
        <h2>Looking for someone who can connect the data, the system, and the story?</h2>
        <p>I’m currently exploring data analyst, business intelligence, and data engineering opportunities in the DC area and remote.</p>
        <div className="actions"><a className="button primary" href="mailto:Bshussein@gmail.com">Email me ↗</a><a className="button secondary" href="https://www.linkedin.com/in/bander-hu/" {...external}>Connect on LinkedIn ↗</a></div>
      </div></section>
    </main>
    <SiteFooter />
  </>;
}

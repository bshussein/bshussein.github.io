const external = { target: "_blank", rel: "noreferrer" } as const;

export function SiteHeader() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="siteHeader">
      <nav className="shell nav" aria-label="Primary navigation">
        <a className="brand" href="/">Bander <span>Hussein</span></a>
        <div className="navlinks">
          <a href="/#about">About</a>
          <a href="/#work">Projects</a>
          <a href="/#experience">Experience</a>
          <a href="/#contact">Contact</a>
        </div>
        <a className="availability" href="https://www.linkedin.com/in/bander-hu/" {...external}><i /> Open to work</a>
      </nav>
    </header>
  </>;
}

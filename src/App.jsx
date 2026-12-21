import React from "react";
import "./portfolio.css";

// Add your details. Empty ones stay hidden.
const contact = { Email: "", LinkedIn: "", GitHub: "" };

const skills = [
  { title: "Frontend", detail: "React, JavaScript, HTML, CSS" },
  { title: "Backend & API", detail: ".NET, REST API integration" },
  { title: "Tools & Workflow", detail: "Git" },
];

// Add: { name: "", type: "", description: "", stack: "", link: "" }
const projects = [];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function App() {
  const handlePrint = () => window.print();
  const links = Object.entries(contact).filter(([, v]) => v);
  const hasProjects = projects.length > 0;

  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Prakash Kumar Solanki home">
          <span className="brand-mark">PK</span>
          <span>Prakash Kumar Solanki</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          {hasProjects && <a href="#projects">Projects</a>}
          {links.length > 0 && <a href="#contact">Contact</a>}
        </nav>
        <button className="header-cta" onClick={handlePrint}>Print / Save PDF <ArrowIcon /></button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> PORTFOLIO &amp; RESUME</p>
            <h1><span>Prakash Kumar Solanki </span></h1>
            <p className="hero-role">Full Stack Developer · React / .NET</p>
            <p className="hero-intro">
              I build React web applications and connect them to the APIs and data behind them.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">View my experience <ArrowIcon /></a>
              {links.length > 0 && <a className="button button-secondary" href="#contact">Get in touch</a>}
            </div>
            <div className="hero-meta">
              <span><span className="meta-line" /> Open to opportunities</span>
            </div>
          </div>
          {/* <div className="hero-art" aria-label="Abstract decorative initials PK">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-grid" />
            <div className="art-card">
              <span className="art-label">DEVELOPER</span>
              <span className="art-initials">PK</span>
              <span className="art-caption">Ideas into experiences.</span>
            </div>
            <span className="floating-tag tag-top">FRONTEND <span>✳</span></span>
            <span className="floating-tag tag-bottom">BACKEND <span>↗</span></span>
            <span className="art-spark">✳</span>
          </div> */}
         
<div className="hero-art" aria-label="Animated developer illustration">
  <div className="art-orbit orbit-one">
    <span className="orbit-dot" />
  </div>
  <div className="art-orbit orbit-two">
    <span className="orbit-dot green-dot" />
  </div>

  <div className="art-grid" />

  <div className="floating-tag tag-top">
    REACT <span>⚛</span>
  </div>

  <div className="floating-tag tag-bottom">
    .NET API <span>↗</span>
  </div>

  <div className="art-card">
    <div className="code-window-top">
      <div className="window-dots">
        <span />
        <span />
        <span />
      </div>
      <span className="code-file">developer.jsx</span>
    </div>

    <div className="code-content">
      <p className="code-comment">// Hello, world!</p>
      <p><span className="code-purple">const</span> developer = {'{'}</p>
      <p className="code-indent">
        name: <span className="code-yellow">'Prakash'</span>,
      </p>
      <p className="code-indent">
        role: <span className="code-green">'Full Stack'</span>,
      </p>
      <p className="code-indent">
        passion: <span className="code-yellow">'Building'</span>
      </p>
      <p>{'}'};</p>
      <div className="code-divider" />
      <div className="code-status">
        <span className="status-dot" />
        <span>Ready to build something great</span>
      </div>
    </div>
  </div>

  <span className="art-spark spark-one">✳</span>
  <span className="art-spark spark-two">✦</span>
</div>

        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span>
            <span className="strip-symbol">✳</span>
            <span>BUILT WITH PURPOSE</span>
            <span className="strip-symbol">✳</span>
            <span>ALWAYS LEARNING</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">ABOUT</p>
            <h2>A little about <span>me.</span></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I’m a software developer who turns requirements into clear, reliable web applications.
            </p>
            <div className="about-detail">
              <p><strong>S3 Techno</strong> · Software Developer · Feb 2025 – Sep 2026<br />React web application and API integration for a product-based ERP company.</p>
              <p><strong>Sanchi Solutions</strong> · Software Developer · Mar 2023 – Oct 2024</p>
              <p><strong>Accurate Solutions</strong> · Software Developer · Jun 2022 – Nov 2022</p>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">CAPABILITIES</p>
              <h2>My technical <span>toolkit.</span></h2>
            </div>
            <div className="skill-grid">
              {skills.map((skill, index) => (
                <article className="skill-card" key={skill.title}>
                  <span className="card-number">0{index + 1}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {hasProjects && (
          <section className="content-section section-wrap" id="projects">
            <div className="section-heading">
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Projects with <span>purpose.</span></h2>
            </div>
            <div className="project-list">
              {projects.map((project, i) => (
                <article className="project-card" key={project.name}>
                  <div className="project-number">0{i + 1}</div>
                  <div className="project-main">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <span className="project-stack">{project.stack}</span>
                  </div>
                  <div className="project-action">
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowIcon /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="resume-band">
          <div className="section-wrap resume-inner">
            <div>
              <p className="eyebrow">RESUME</p>
              <h2>Take a copy<br /><span>with you.</span></h2>
              <p>Save my experience and skills as a PDF.</p>
            </div>
            <button className="button button-light" onClick={handlePrint}>Print / Save as PDF <ArrowIcon /></button>
          </div>
        </section>

        {links.length > 0 && (
          <section className="content-section section-wrap contact-section" id="contact">
            <div className="section-heading">
              <p className="eyebrow">CONTACT</p>
              <h2>Have a good idea?<br /><span>Let's talk.</span></h2>
            </div>
            <div className="hero-actions">
              {links.map(([label, value]) => (
                <a className="button button-secondary" key={label} href={label === "Email" ? `mailto:${value}` : value}>{label}: {value}</a>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">PK</span><span>Prakash Kumar Solanki</span></a>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}
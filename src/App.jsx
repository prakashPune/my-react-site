import React from "react";
import "./portfolio.css";

const skills = [
  { title: "Frontend", detail: "Add your frontend technologies" },
  { title: "Backend", detail: "Add your backend technologies" },
  { title: "Database", detail: "Add your databases and data tools" },
  { title: "Tools & Workflow", detail: "Add Git, deployment, testing, and other tools" },
];

const projects = [
  {
    number: "01",
    name: "Project One",
    type: "Web application",
    description: "Replace this with a short description of a project you have built, the problem it solves, and your contribution.",
    stack: "Add technologies used",
    link: "",
  },
  {
    number: "02",
    name: "Project Two",
    type: "Full-stack application",
    description: "Describe another project here. Highlight an important feature, technical decision, or result.",
    stack: "Add technologies used",
    link: "",
  },
  {
    number: "03",
    name: "Project Three",
    type: "Personal / academic project",
    description: "Use this card for another portfolio project, internship assignment, or academic project.",
    stack: "Add technologies used",
    link: "",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function App() {
  const handlePrint = () => window.print();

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
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="header-cta" onClick={handlePrint}>Print / Save PDF <ArrowIcon /></button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> PORTFOLIO &amp; RESUME</p>
            <h1>Prakash Kumar<br /><span>Solanki.</span></h1>
            <p className="hero-role">Full Stack Developer</p>
            <p className="hero-intro">
              I build thoughtful digital experiences, from clean user interfaces to the systems that power them.
              Explore my skills, projects, and professional background below.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-line" /> Open to opportunities</span>
              <span>Resume · Projects · Contact</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract decorative initials PK">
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
            <p className="eyebrow">01 / ABOUT</p>
            <h2>A little about <span>me.</span></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I’m Prakash Kumar Solanki, a Full Stack Developer focused on creating useful, accessible, and reliable web experiences.
            </p>
            <div className="about-detail">
              <p>
                I enjoy working across the stack—understanding a problem, shaping a user-friendly interface, and connecting it
                to the logic and data behind it. I value clear code, continuous learning, and practical solutions.
              </p>
              <p className="edit-note">Personalize this paragraph with your real experience, education, interests, and career goals.</p>
              <a className="text-link" href="#contact">Let's connect <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading heading-row">
              <div>
                <p className="eyebrow">02 / CAPABILITIES</p>
                <h2>My technical <span>toolkit.</span></h2>
              </div>
              <p className="heading-aside">Replace the prompts below with technologies you actually know and use.</p>
            </div>
            <div className="skill-grid">
              {skills.map((skill, index) => (
                <article className="skill-card" key={skill.title}>
                  <span className="card-number">0{index + 1}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.detail}</p>
                  <span className="card-corner" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>Projects with <span>purpose.</span></h2>
            </div>
            <p className="heading-aside">Showcase real work, with a clear description of your role and the technologies used.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className="project-stack">{project.stack}</span>
                </div>
                <div className="project-action">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowIcon /></a>
                  ) : (
                    <span className="project-placeholder" title="Add your project URL">Add link ↗</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-band">
          <div className="section-wrap resume-inner">
            <div>
              <p className="eyebrow">04 / RESUME</p>
              <h2>Make the next move<br /><span>count.</span></h2>
              <p>Use your browser's print dialog to save this page as a PDF. Add your complete resume details before sharing it professionally.</p>
            </div>
            <button className="button button-light" onClick={handlePrint}>Print / Save as PDF <ArrowIcon /></button>
          </div>
        </section>

        <section className="content-section section-wrap contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">05 / CONTACT</p>
            <h2>Have a good idea?<br /><span>Let's talk.</span></h2>
          </div>
          <div className="contact-bottom">
            <p>I'm interested in connecting about development opportunities, collaborations, and meaningful projects.</p>
            <div className="contact-placeholder">
              <strong>Add your contact details</strong>
              <span>Email · LinkedIn · GitHub · Location (optional)</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">PK</span><span>Prakash Kumar Solanki</span></a>
        <span>Designed for learning, built for what’s next.</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="/" aria-label="Home">My<span>Site</span></a>
        <a className="nav-link" href="mailto:hello@example.com">Contact</a>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="status-dot" /> REACT + VITE · READY TO BUILD</div>
        <h1>Your next idea<br /><span>starts here.</span></h1>
        <p className="intro">
          A clean, lightweight React starter. Customize this page, push your code to GitHub,
          and deploy it on Vercel.
        </p>
        <div className="actions">
          <a className="primary-button" href="https://vercel.com/new" target="_blank" rel="noreferrer">
            Deploy with Vercel <span aria-hidden="true">↗</span>
          </a>
          <a className="secondary-button" href="https://github.com/" target="_blank" rel="noreferrer">
            View GitHub
          </a>
        </div>
        <div className="feature-grid">
          <article className="feature">
            <div className="feature-icon">⚛</div>
            <h2>React</h2>
            <p>Component-based and easy to customize.</p>
          </article>
          <article className="feature">
            <div className="feature-icon">⚡</div>
            <h2>Vite</h2>
            <p>Fast development and production builds.</p>
          </article>
          <article className="feature">
            <div className="feature-icon">↗</div>
            <h2>Vercel ready</h2>
            <p>Build output configured for deployment.</p>
          </article>
        </div>
      </section>

      <footer>Built with React · Ready for your next project</footer>
    </main>
  )
}

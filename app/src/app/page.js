export const dynamic = 'force-dynamic';

export default function Home() {
  const appTitle = process.env.NEXT_PUBLIC_APP_TITLE;

  if (!appTitle) {
    throw new Error('Missing required environment variable: NEXT_PUBLIC_APP_TITLE');
  }

  return (
    <div className="wrapper">
      <header className="nav">
        <div className="brand">NextApp</div>
        <nav className="nav-links">
          <span>Features</span>
          <span>Pricing</span>
          <span>Docs</span>
          <a className="nav-cta" href="#start">
            Get Started
          </a>
        </nav>
      </header>

      <section className="hero">
        <h1>{appTitle}</h1>
        <p>
          A fast, clean web application built with Next.js and deployed automatically with HTTPS.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href="#start">
            Get Started
          </a>
          <a className="btn-secondary" href="#features">
            Learn More
          </a>
        </div>
      </section>

      <section id="features" className="features">
        <div className="feature-card">
          <h3>Fast Performance</h3>
          <p>Optimized server rendering and static asset delivery out of the box.</p>
        </div>
        <div className="feature-card">
          <h3>Automatic HTTPS</h3>
          <p>Instant SSL certificates and global CDN caching on every deployment.</p>
        </div>
        <div className="feature-card">
          <h3>Git Integration</h3>
          <p>Every push to the main branch triggers a clean production build.</p>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    number: '01',
    icon: 'scan',
    title: 'Quick, simple check-ins',
    description:
      'Scan a meal pass in seconds and keep the line moving without paper lists or guesswork.',
  },
  {
    number: '02',
    icon: 'chart',
    title: 'A clearer picture',
    description:
      'See meal activity as it happens and understand what is being served across your program.',
  },
  {
    number: '03',
    icon: 'people',
    title: 'Everyone in sync',
    description:
      'Give coordinators, service teams, and members a shared, up-to-date view of meal access.',
  },
];

const steps = [
  {
    number: '1',
    title: 'Set up your program',
    description: 'Organize your meal service and the people it supports in one place.',
  },
  {
    number: '2',
    title: 'Scan at the serving point',
    description: 'Verify each meal pass with a fast scan from your team’s device.',
  },
  {
    number: '3',
    title: 'Keep track with ease',
    description: 'Review clear records and stay on top of daily meal activity.',
  },
];

function Icon({ name, size = 20 }) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'scan') {
    return (
      <svg {...sharedProps}>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M8 8h8v8H8zM4 12h2m12 0h2M12 4v2m0 12v2" />
      </svg>
    );
  }

  if (name === 'chart') {
    return (
      <svg {...sharedProps}>
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 4-4 3 2 6-7" />
        <path d="M16 6h4v4" />
      </svg>
    );
  }

  if (name === 'people') {
    return (
      <svg {...sharedProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8v.2h-4" />
      </svg>
    );
  }

  if (name === 'arrow') {
    return (
      <svg {...sharedProps}>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" />
      <path d="M8.5 12h7" />
    </svg>
  );
}

function MealPassPreview() {
  return (
    <div className="preview-wrap" aria-label="Preview of the MyTrack meal dashboard">
      <div className="preview-orbit preview-orbit-one" />
      <div className="preview-orbit preview-orbit-two" />
      <div className="preview-card">
        <div className="preview-topbar">
          <div className="preview-brand">
            <span className="preview-brand-mark"><Icon name="meal" size={17} /></span>
            <span>MyTrack</span>
          </div>
          <span className="preview-avatar">JM</span>
        </div>

        <div className="preview-greeting">
          <div>
            <span className="preview-eyebrow">TUESDAY, 12:30 PM</span>
            <h2>Good afternoon, James</h2>
          </div>
          <span className="preview-status"><span /> Meal service open</span>
        </div>

        <div className="pass-card">
          <div className="pass-content">
            <span className="pass-label">YOUR MEAL PASS</span>
            <strong>Lunch access</strong>
            <span className="pass-detail">Ready to scan · Today</span>
            <span className="pass-id">MT-2048-071</span>
          </div>
          <div className="qr-code" aria-hidden="true">
            <span className="qr-eye qr-eye-top-left" />
            <span className="qr-eye qr-eye-top-right" />
            <span className="qr-eye qr-eye-bottom-left" />
            <span className="qr-pixels" />
          </div>
        </div>

        <div className="preview-summary">
          <div className="summary-heading">
            <span>Today at a glance</span>
            <span className="summary-live"><span /> Updated just now</span>
          </div>
          <div className="summary-grid">
            <div className="summary-stat">
              <span className="summary-icon summary-icon-green"><Icon name="people" size={16} /></span>
              <span className="summary-label">Meals served</span>
              <strong>Today</strong>
            </div>
            <div className="summary-stat">
              <span className="summary-icon summary-icon-peach"><Icon name="scan" size={16} /></span>
              <span className="summary-label">Fast check-in</span>
              <strong>One scan</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-note">
        <span className="floating-note-icon"><Icon name="scan" size={17} /></span>
        <span><strong>Pass verified</strong><small>Check-in complete</small></span>
        <span className="floating-check">✓</span>
      </div>
    </div>
  );
}

function LandingPage() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="MyTrack home">
            <span className="brand-mark"><Icon name="meal" size={20} /></span>
            <span>mytrack<span className="brand-period">.</span></span>
          </a>
          <div className="nav-links">
            <a href="#features">Why MyTrack</a>
            <a href="#how-it-works">How it works</a>
          </div>
          <a className="nav-cta" href="#get-started">
            Get started <Icon name="arrow" size={16} />
          </a>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-container">
          <div className="hero-copy">
            <div className="eyebrow-pill"><span /> MEALS, MADE EASIER</div>
            <h1>Good meals.<br /><span>Better tracking.</span></h1>
            <p className="hero-description">
              A simpler way to manage meal access. MyTrack brings people, meal
              check-ins, and daily records together—so your team can focus on
              serving with care.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#how-it-works">
                See how it works <Icon name="arrow" size={18} />
              </a>
              <a className="button button-secondary" href="#features">Explore the platform</a>
            </div>
            <div className="hero-assurance">
              <span className="assurance-icon"><Icon name="scan" size={16} /></span>
              <span>Simple for your team. Clear for everyone.</span>
            </div>
          </div>
          <MealPassPreview />
        </div>
        <div className="hero-bottom">
          <span>BUILT FOR BETTER MEAL EXPERIENCES</span>
          <span className="hero-bottom-line" />
          <span>One thoughtful step at a time</span>
        </div>
      </section>

      <section className="features-section section-pad" id="features">
        <div className="section-heading">
          <span className="section-kicker">A BETTER WAY TO SERVE</span>
          <h2>Less time managing.<br /><span>More time caring.</span></h2>
          <p>Everything you need to make meal access feel effortless—for your team and the people you serve.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <span className="feature-icon"><Icon name={feature.icon} size={22} /></span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section section-pad" id="how-it-works">
        <div className="steps-intro">
          <span className="section-kicker">GETTING STARTED IS EASY</span>
          <h2>Three steps.<br /><span>A smoother service.</span></h2>
          <p>MyTrack keeps the process straightforward from the first setup to every daily check-in.</p>
          <a className="text-link" href="#get-started">Make meal tracking simpler <Icon name="arrow" size={17} /></a>
        </div>
        <div className="steps-list">
          {steps.map((step) => (
            <article className="step-item" key={step.number}>
              <span className="step-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <Icon name="arrow" size={18} />
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section section-pad" id="get-started">
        <div className="closing-card">
          <span className="closing-decoration closing-decoration-one" />
          <span className="closing-decoration closing-decoration-two" />
          <div className="closing-content">
            <span className="closing-kicker">A LITTLE MORE CLARITY, EVERY DAY</span>
            <h2>Make every meal<br />count for more.</h2>
            <p>Bring your meal service into focus with simple, thoughtful tracking.</p>
            <a className="button button-light" href="#features">
              Explore the platform <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="closing-mark"><Icon name="meal" size={82} /></div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><Icon name="meal" size={18} /></span>
          <span>mytrack<span className="brand-period">.</span></span>
        </a>
        <p>Thoughtful meal tracking, made simple.</p>
        <span className="footer-copyright">© MyTrack</span>
      </footer>
    </main>
  );
}

export default LandingPage;

import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M20 3.5 35 12v16L20 36.5 5 28V12L20 3.5Z" fill="currentColor" />
      <path
        d="M20 28.5c-5.3-3.1-7.9-7.7-7.6-13.8 5.7.5 9.5 3.1 11.4 7.8 1.2-3.4 3.5-5.7 7-6.8-.2 7.3-3.8 11.6-10.8 12.8Z"
        fill="var(--surface)"
      />
    </svg>
  )
}

function BenefitIcon({ icon }) {
  const paths = {
    neighbor: (
      <>
        <path d="M4 11.5 12 5l8 6.5" />
        <path d="M6.5 10.5v9h11v-9M10 19.5v-5h4v5" />
        <path d="M16.5 8.5 20 6v5" />
      </>
    ),
    store: (
      <>
        <path d="M4 10h16l-1.5-5h-13L4 10Z" />
        <path d="M5.5 10v10h13V10M9 20v-6h6v6" />
        <path d="M4 10c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0" />
      </>
    ),
    together: (
      <>
        <path d="M12 20s-7.5-4.4-7.5-10a4 4 0 0 1 7.5-1.9A4 4 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />
        <path d="M8 12h2l1.2-2.2 1.7 4.4 1.1-2.2H16" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[icon]}
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={content.brand}>
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>{content.brand}</span>
        </a>
        <nav className="site-nav" aria-label={content.navigation.label}>
          {content.navigation.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function HeroVisual() {
  const { visual } = content.hero

  return (
    <div className="hero-visual" aria-hidden="true">
      <span className="visual-orbit visual-orbit-one" />
      <span className="visual-orbit visual-orbit-two" />
      <span className="visual-leaf visual-leaf-one" />
      <span className="visual-leaf visual-leaf-two" />
      <div className="bundle-card">
        <div className="bundle-heading">
          <span className="bundle-sparkle">✳</span>
          <span>{visual.label}</span>
          <span className="bundle-menu">···</span>
        </div>
        <div className="bundle-art">
          <span className="produce produce-one" />
          <span className="produce produce-two" />
          <span className="produce produce-three" />
          <span className="produce produce-four" />
          <span className="produce produce-five" />
          <span className="bundle-bag" />
          <span className="bundle-handle" />
          <span className="bundle-ribbon" />
        </div>
        <div className="bundle-copy">
          <strong>{visual.title}</strong>
          <span>{visual.subtitle}</span>
        </div>
      </div>
      <div className="visual-badge">
        <span className="badge-dot" />
        {visual.badge}
      </div>
      <div className="visual-note">
        <span className="note-check">✓</span>
        {visual.note}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section page-width" id="top">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-sparkle">✳</span>
          {content.hero.eyebrow}
        </p>
        <h1>
          <span>{content.hero.title[0]}</span>
          <span className="title-highlight">{content.hero.title[1]}</span>
        </h1>
        <p className="hero-description">{content.hero.description}</p>
        <div className="hero-actions">
          {content.hero.actions.map((action) => (
            <a
              className={`button button-${action.style}`}
              href={action.href}
              key={action.href}
            >
              {action.label}
              <span className="button-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="hero-footnote">
          <span className="footnote-dot" />
          {content.steps.note}
        </p>
      </div>
      <HeroVisual />
    </section>
  )
}

function Benefits() {
  const { benefits } = content

  return (
    <section className="benefits-section section-pad" id={benefits.id}>
      <div className="page-width">
        <SectionHeading
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          description={benefits.description}
        />
        <div className="benefit-grid">
          {benefits.cards.map((card, index) => (
            <article className="benefit-card" key={card.label}>
              <div className={`benefit-icon benefit-icon-${index + 1}`}>
                <BenefitIcon icon={card.icon} />
              </div>
              <h3>{card.label}</h3>
              <p className="card-description">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const { steps } = content

  return (
    <section className="steps-section section-pad" id={steps.id}>
      <div className="page-width">
        <SectionHeading
          eyebrow={steps.eyebrow}
          title={steps.title}
          description={steps.description}
        />
        <ol className="steps-grid">
          {steps.items.map((step) => (
            <li className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <span className="step-connector" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="steps-note">
          <span className="note-info" aria-hidden="true">i</span>
          {steps.note}
        </p>
      </div>
    </section>
  )
}

function FAQ() {
  const { faq } = content

  return (
    <section className="faq-section section-pad" id={faq.id}>
      <div className="page-width faq-layout">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <div className="faq-list">
          {faq.items.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Trust() {
  const { trust } = content

  return (
    <section className="trust-section section-pad" id={trust.id}>
      <div className="page-width">
        <SectionHeading
          eyebrow={trust.eyebrow}
          title={trust.title}
          description={trust.description}
        />
        <div className="trust-grid">
          {trust.items.map((item) => (
            <article className="trust-card" key={item.number}>
              <span className="trust-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const { contact } = content

  return (
    <section className="contact-section section-pad" id={contact.id}>
      <div className="page-width">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        />
        <div className="contact-grid">
          {contact.cards.map((card, index) => (
            <article
              className={`contact-card contact-card-${index + 1}`}
              id={card.id}
              key={card.id}
            >
              <p className="contact-card-label">{card.label}</p>
              <h3>{card.title}</h3>
              <div className="field-preview">
                <span className="field-preview-label">{card.fieldsLabel}</span>
                <ul>
                  {card.fields.map((field) => <li key={field}>{field}</li>)}
                </ul>
              </div>
              <button className="button button-disabled" type="button" disabled>
                {card.action}
                <span className="button-arrow" aria-hidden="true">↗</span>
              </button>
              <p className="contact-unavailable">{contact.unavailable}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer.description}</p>
        <span className="footer-copyright">{content.footer.copyright}</span>
        <a className="back-to-top" href="#top">{content.footer.backToTop} ↑</a>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <FAQ />
        <Waitlist />
        <Trust />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

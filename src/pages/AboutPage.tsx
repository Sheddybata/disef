import { Fragment } from "react";
import {
  IASPIRE_VALUES,
  LEADERSHIP_INTRO,
  LEADERSHIP_TEAM,
  THEORY_OF_CHANGE_BODY,
  THEORY_OF_CHANGE_IMAGES,
} from "@/data/aboutContent";
import { ABOUT_US_IMAGE_SRC } from "@/data/site";

export function AboutPage() {
  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">About</p>
          <h1>Who we are</h1>
          <p className="lead">
            We exist to turn compassion into durable change—for families, young leaders, and communities rebuilding
            hope after crisis.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="prose">
            <h2>Our story</h2>
            <p>
              Dr. Isa El-buba Foundation was founded to create lasting social change by addressing social and economic
              inequalities across Nigeria. We work with local partners to ensure programs reflect community priorities
              and deliver measurable outcomes.
            </p>
            <p>
              From leadership development in schools to medical outreaches and skills training, our approach combines
              practical support with a commitment to dignity, transparency, and justice.
            </p>
            <h3>Vision</h3>
            <p>To lead efforts in peace, justice, and sustainable development.</p>
            <h3>Mission</h3>
            <p>
              Empower communities with innovative, transformative programs that foster equity and opportunity—especially
              for those at the margins.
            </p>
          </div>
          <div className="about-us-figure">
            <img src={ABOUT_US_IMAGE_SRC} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="section about-leadership band-muted">
        <div className="container">
          <div className="about-section-head">
            <p className="eyebrow">Leadership</p>
            <h2>Get to know our team</h2>
            <p className="about-lead-intro">{LEADERSHIP_INTRO}</p>
          </div>
          <div className="about-team-grid">
            {LEADERSHIP_TEAM.map((member) => (
              <article key={member.name} className="about-team-card">
                <div className="about-team-card-photo">
                  <img src={member.imageSrc} alt={member.imageAlt} loading="lazy" decoding="async" />
                </div>
                <h3 className="about-team-name">{member.name}</h3>
                <p className="about-team-role">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-approach" aria-labelledby="iaspire-heading">
        <div className="container">
          <div className="iaspire-shell">
            <header className="iaspire-header">
              <p className="eyebrow">Approach</p>
              <h2 id="iaspire-heading" className="iaspire-title">
                Our values <span className="iaspire-title-mark">(I‑ASPIRE)</span>
              </h2>
              <p className="iaspire-lede">
                Seven words—integrity through empowerment—summarise how we think, partner, and hold ourselves accountable.
              </p>
            </header>

            <div className="iaspire-strip" aria-hidden="true">
              {IASPIRE_VALUES.map((v, idx) => (
                <Fragment key={`${v.word}-${idx}`}>
                  {idx > 0 ? <span className="iaspire-strip-sep" /> : null}
                  <span className="iaspire-strip-bubble" title={`${v.letter}: ${v.word}`}>
                    {v.letter}
                  </span>
                </Fragment>
              ))}
            </div>

            <ol className="iaspire-matrix" aria-label="I-A-S-P-I-R-E values explained">
              {IASPIRE_VALUES.map((v, idx) => (
                <li key={`${v.word}-${idx}`} className="iaspire-matrix-item">
                  <span className="iaspire-matrix-letter" aria-hidden>
                    {v.letter}
                  </span>
                  <span className="iaspire-matrix-word">{v.word}</span>
                </li>
              ))}
            </ol>

            <p className="iaspire-closing">
              Together, these values <strong>guide everything we do.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="section about-theory band-muted">
        <div className="container">
          <div className="about-section-head center">
            <h2>Theory of Change</h2>
          </div>
          <div className="theory-gallery">
            {THEORY_OF_CHANGE_IMAGES.map((img) => (
              <div key={img.src} className="theory-gallery-item">
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
          <div className="prose narrow theory-prose">
            <p>{THEORY_OF_CHANGE_BODY}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Transparency</h2>
          <p>
            We are building a public transparency section with summaries of activities and fund use. Link your audited
            reports, annual summary PDFs, and registration details here when available.
          </p>
        </div>
      </section>
    </div>
  );
}

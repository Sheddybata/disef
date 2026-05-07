import { Link } from "react-router-dom";
import { useDonateModal } from "@/components/DonateModal";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { ProgramFocusImage } from "@/components/ProgramFocusImage";
import { StoryCoverImage } from "@/components/StoryCoverImage";
import { ABOUT_US_IMAGE_SRC, IMPACT_STATS, PROGRAMS, STORIES } from "@/data/site";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso),
  );
}

export function HomePage() {
  const { openDonate } = useDonateModal();
  return (
    <>
      <section className="hero hero-home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Isa El-buba Foundation</p>
            <h1>Every day, we work to empower communities, promote social justice, and build hope across Nigeria.</h1>
            <p className="lead">
              We convene young leaders, deliver humanitarian relief, and grow livelihoods through practical skills—rooted
              in accountability and community partnership.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-donate" onClick={openDonate}>
                Support our work
              </button>
              <Link className="btn btn-outline" to="/our-work">
                Explore programs
              </Link>
            </div>
          </div>
          <div className="hero-media">
            <HeroSlideshow />
          </div>
        </div>
      </section>

      <section className="section section-impact band-gold">
        <div className="container">
          <div className="impact-intro">
            <h2>Impact at a glance</h2>
            <p>
              Documented totals from livelihood intakes and health missions—skills program demand, displaced-family
              consultations, maternal care and malaria services, outreach coverage—paired with grassroots protection and
              agriculture training that multiply those gains.
            </p>
          </div>
          <div className="impact-grid">
            {IMPACT_STATS.map((item) => (
              <div key={item.label} className="impact-card">
                <p className="impact-value">{item.value}</p>
                <p className="impact-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Where we focus</h2>
            <p>Six interconnected programs spanning youth leadership, clinical outreach, gender justice, livelihoods, child safeguarding, and agriculture.</p>
          </div>
          <div className="card-grid card-grid-3">
            {PROGRAMS.map((p) => (
              <article key={p.slug} className="focus-card">
                <ProgramFocusImage program={p} />
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <Link className="text-link" to={`/our-work/${p.slug}`}>
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-muted">
        <div className="container split">
          <div>
            <h2>About us</h2>
            <p>
              Dr. Isa El-buba Foundation was founded to create lasting social change by addressing social and economic
              inequalities. Our vision is to lead efforts in peace, justice, and sustainable development; our mission
              is to empower communities with innovative, transformative programs that foster equity and opportunity.
            </p>
            <Link className="text-link" to="/about">
              Read our full story
            </Link>
          </div>
          <div className="about-us-figure">
            <img src={ABOUT_US_IMAGE_SRC} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Latest stories</h2>
            <Link className="text-link" to="/stories">
              View all stories
            </Link>
          </div>
          <div className="card-grid card-grid-3">
            {STORIES.slice(0, 3).map((s) => (
              <article key={s.slug} className="story-teaser">
                <Link to={`/stories/${s.slug}`} className="story-teaser-link">
                  <StoryCoverImage story={s} className="story-teaser-thumb" />
                  <div className="story-teaser-body">
                    <p className="story-meta">
                      <span>{s.category}</span>
                      <time dateTime={s.date}>{formatDate(s.date)}</time>
                    </p>
                    <h3>{s.title}</h3>
                    <p>{s.excerpt}</p>
                    <span className="text-link">Read story</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-cta">
        <div className="container cta-panel">
          <div>
            <h2>Get involved</h2>
            <p>Partnership multiplies impact—through giving, volunteering, or collaborating with us in the field.</p>
          </div>
          <div className="cta-actions">
            <button type="button" className="btn btn-donate" onClick={openDonate}>
              Donate
            </button>
            <Link className="btn btn-ghost-light" to="/get-involved#volunteer">
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

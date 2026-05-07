import { Link } from "react-router-dom";
import { ProgramFocusImage } from "@/components/ProgramFocusImage";
import { PROGRAMS } from "@/data/site";

export function OurWorkPage() {
  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">Our work</p>
          <h1>Programs built with communities</h1>
          <p className="lead">
            From Y-LIFT classrooms to mobile clinics, gender-justice campaigns, skills academies, safeguarding in schools,
            and SCAAD-linked agriculture—we meet urgent needs while building long-term resilience.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid card-grid-3">
            {PROGRAMS.map((p) => (
              <article key={p.slug} className="program-card">
                <ProgramFocusImage program={p} label={`${p.title} — cover`} />
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <Link className="text-link" to={`/our-work/${p.slug}`}>
                  Program details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

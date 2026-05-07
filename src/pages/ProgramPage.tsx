import { Link, useParams } from "react-router-dom";
import { ProgramDetailGallery } from "@/components/ProgramDetailGallery";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { PROGRAMS } from "@/data/site";

const EXTRA: Record<string, string[]> = {
  "y-lift": [
    "Workshops weave dialogue, facilitation skills, and real-world dilemmas into a single transformative school-day experience tailored for teenagers.",
    "Alumni are encouraged to cascade leadership projects that address community issues they identify—maintaining mentorship touchpoints whenever possible.",
  ],
  "health-outreach": [
    "Field teams prioritise screenings, ante-natal triage, and rapid diagnostics so families depart with actionable care plans—even when settlements are fragile or mobile.",
    "Community health volunteers amplify education on sanitation, menstrual hygiene, and malaria prevention alongside clinical teams.",
  ],
  "gender-justice": [
    "Interventions pair youth-friendly messaging with safe referral routes so disclosures made during sensitisation programmes connect quickly to survivor-centred assistance.",
    "Male allyship curricula challenge harmful norms without stigmatising entire communities—laying groundwork for enduring behaviour change beyond campaign windows.",
  ],
  "king-solomon-skills": [
    "Curriculum rotates through vocational tracks aligned with labour demand while loan readiness clinics demystify record-keeping, pricing, and responsible borrowing.",
    "Graduates join peer networks that continue mentorship, troubleshoot market shocks, and surface new apprenticeship openings.",
  ],
  "child-protection": [
    "Incident protocols unite school leadership, safeguarding focal points, and statutory agencies following national child-rights frameworks.",
    "Child-friendly interview spaces and psycho-educational referrals protect dignity while investigations unfold.",
  ],
  "agriculture-training": [
    "Modules span climate-smart inputs, nutritious crop mixes, cooperative marketing, and low-cost drip alternatives suited to peri-urban gardens.",
    "Extension agents follow up quarterly to troubleshoot pests, harvesting cycles, and first sales—bridging classrooms to livelihood results.",
  ],
};

export function ProgramPage() {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="page">
        <section className="section">
          <div className="container narrow">
            <h1>Program not found</h1>
            <p>
              <Link to="/our-work">Back to our work</Link>
            </p>
          </div>
        </section>
      </div>
    );
  }

  const paragraphs = EXTRA[program.slug] ?? [];
  const gallery = program.focusGalleryFiles;

  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">Our work</p>
          <h1>{program.title}</h1>
          <p className="lead">{program.short}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split program-detail-split">
          <div className="prose">
            <p className="intro">{program.excerpt}</p>
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              <Link className="text-link" to="/get-involved">
                Support this program
              </Link>
            </p>
          </div>
          <div className="stack program-detail-gallery-col">
            {gallery ? (
              <ProgramDetailGallery files={gallery} />
            ) : (
              <>
                <PlaceholderImage label={`${program.title} — photo 1`} ratio="4/3" />
                <PlaceholderImage label={`${program.title} — photo 2`} ratio="16/9" />
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

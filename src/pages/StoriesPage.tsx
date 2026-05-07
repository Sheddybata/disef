import { Link } from "react-router-dom";
import { MediaGallery } from "@/components/MediaGallery";
import { StoryCoverImage } from "@/components/StoryCoverImage";
import { GALLERY_FILES } from "@/data/galleryImages";
import { STORIES } from "@/data/site";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

export function StoriesPage() {
  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">Stories &amp; media</p>
          <h1>News, field notes, and video</h1>
          <p className="lead">
            Follow our activities across Nigeria—written updates and embedded YouTube features when a story includes
            video.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-grid">
            {STORIES.map((s) => (
              <article key={s.slug} className="story-card">
                <Link to={`/stories/${s.slug}`} className="story-card-link">
                  <div className="story-thumb">
                    <StoryCoverImage story={s} />
                  </div>
                  <div className="story-card-body">
                    <p className="story-meta">
                      <span>{s.category}</span>
                      <time dateTime={s.date}>{formatDate(s.date)}</time>
                    </p>
                    <h2>{s.title}</h2>
                    <p>{s.excerpt}</p>
                    <span className="text-link">Read more</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-muted media-gallery-section" aria-labelledby="gallery-heading">
        <div className="container">
          <MediaGallery files={GALLERY_FILES} />
        </div>
      </section>
    </div>
  );
}

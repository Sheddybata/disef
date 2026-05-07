import { Link, useParams } from "react-router-dom";
import { StoryCoverImage } from "@/components/StoryCoverImage";
import { STORIES } from "@/data/site";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

export function StoryPostPage() {
  const { slug } = useParams();
  const story = STORIES.find((s) => s.slug === slug);

  if (!story) {
    return (
      <div className="page">
        <section className="section">
          <div className="container narrow">
            <h1>Story not found</h1>
            <p>
              <Link to="/stories">Back to stories</Link>
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <article className="article">
        <header className="article-header band-gold">
          <div className="container narrow">
            <p className="story-meta">
              <span>{story.category}</span>
              <time dateTime={story.date}>{formatDate(story.date)}</time>
            </p>
            <h1>{story.title}</h1>
            <p className="lead">{story.excerpt}</p>
          </div>
        </header>

        <div className="section">
          <div className="container prose narrow">
            <StoryCoverImage story={story} className="article-hero-image" />
            {story.body.map((para, i) => (
              <p key={`${story.slug}-${i}`}>{para}</p>
            ))}

            {story.youtubeId ? (
              <div className="video-embed">
                <iframe
                  title={`${story.title} — video`}
                  src={`https://www.youtube-nocookie.com/embed/${story.youtubeId}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : null}

            <p className="article-foot">
              <Link className="text-link" to="/stories">
                ← All stories
              </Link>
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

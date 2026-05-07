import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlideUrls } from "@/data/heroSlides";
import { PlaceholderImage } from "./PlaceholderImage";

const AUTO_ADVANCE_MS = 5200;

export function HeroSlideshow() {
  const slides = heroSlideUrls;
  const [index, setIndex] = useState(0);
  const pauseRef = useRef(false);

  const go = useCallback(
    (dir: number) => {
      if (slides.length === 0) return;
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const id = window.setInterval(() => {
      if (!pauseRef.current) go(1);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [go, slides.length]);

  if (slides.length === 0) {
    return (
      <PlaceholderImage
        label='Add images to public folder: "Hero — foundation field photo"'
        ratio="4/3"
      />
    );
  }

  return (
    <div
      className="hero-slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Foundation photos"
      onMouseEnter={() => {
        pauseRef.current = true;
      }}
      onMouseLeave={() => {
        pauseRef.current = false;
      }}
    >
      <div className="hero-slideshow-viewport">
        {slides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`hero-slideshow-slide${i === index ? " is-active" : ""}`}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>

      {slides.length > 1 ? (
        <>
          <div className="hero-slideshow-dots" role="tablist" aria-label="Slide select">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1} of ${slides.length}`}
                className={`hero-slideshow-dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <div className="hero-slideshow-nav">
            <button
              type="button"
              className="hero-slideshow-arrow"
              aria-label="Previous slide"
              onClick={() => go(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-slideshow-arrow"
              aria-label="Next slide"
              onClick={() => go(1)}
            >
              ›
            </button>
          </div>
        </>
      ) : null}

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}
      </p>
    </div>
  );
}

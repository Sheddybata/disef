import { useCallback, useEffect, useRef, useState } from "react";
import { galleryImageUrl } from "@/data/site";

type MediaGalleryProps = {
  files: readonly string[];
};

export function MediaGallery({ files }: MediaGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const advance = useCallback((delta: number) => {
    setActive((i) => (i === null ? null : (i + delta + files.length) % files.length));
  }, [files.length]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active === null) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) d.showModal();
  }, [active]);

  useEffect(() => {
    if (active === null || files.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        advance(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        advance(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, files.length, advance]);

  useEffect(() => {
    if (active === null) return;
    const id = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, [active]);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const onDialogClose = useCallback(() => {
    setActive(null);
  }, []);

  if (files.length === 0) {
    return (
      <div className="media-gallery-empty">
        <p className="muted">
          No gallery photos yet. Add images to <code>public/gallery/</code> and register them in{" "}
          <code>src/data/galleryImages.ts</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="media-gallery">
      <header className="media-gallery-header">
        <h2 id="gallery-heading">Field &amp; event gallery</h2>
        <p className="lead media-gallery-desc">
          Moments from outreaches, trainings, conferences, and community programmes. Select a thumbnail to enlarge it.
          Use <strong>Prev</strong> / <strong>Next</strong> or your keyboard arrows to move through photos. Press{" "}
          <strong>Escape</strong> or <strong>Close</strong> to return.
        </p>
        <p className="media-gallery-count" aria-live="polite">
          {files.length} {files.length === 1 ? "photo" : "photos"}
        </p>
      </header>

      <ul className="media-gallery-grid" aria-labelledby="gallery-heading">
        {files.map((file, i) => (
          <li key={file} className="media-gallery-cell">
            <button
              type="button"
              className="media-gallery-tile"
              onClick={() => setActive(i)}
              aria-label={`Open photo ${i + 1} of ${files.length} in large view`}
            >
              <img src={galleryImageUrl(file)} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="media-gallery-lightbox"
        onClose={onDialogClose}
        aria-modal="true"
        aria-labelledby="gallery-lightbox-title"
      >
        {active !== null ? (
          <div className="media-gallery-lightbox-fill" onClick={close}>
            <div className="media-gallery-lightbox-panel" onClick={(e) => e.stopPropagation()}>
              <div className="media-gallery-lightbox-toolbar">
                <p id="gallery-lightbox-title" className="media-gallery-lightbox-counter">
                  Photo {active + 1} of {files.length}
                </p>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="media-gallery-lightbox-close"
                  onClick={close}
                >
                  Close
                </button>
              </div>
              <div className="media-gallery-lightbox-stage">
                <button
                  type="button"
                  className="media-gallery-lightbox-nav media-gallery-lightbox-prev"
                  onClick={() => advance(-1)}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <img
                  src={galleryImageUrl(files[active])}
                  alt=""
                  className="media-gallery-lightbox-img"
                  decoding="async"
                />
                <button
                  type="button"
                  className="media-gallery-lightbox-nav media-gallery-lightbox-next"
                  onClick={() => advance(1)}
                  aria-label="Next photo"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

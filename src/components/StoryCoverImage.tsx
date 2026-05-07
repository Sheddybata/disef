import { useState } from "react";
import { storyCoverUrl, type Story } from "@/data/site";

function coverChain(story: Pick<Story, "coverImageFile" | "coverImageFallbackFiles">): string[] {
  const urls = [
    storyCoverUrl(story.coverImageFile),
    ...(story.coverImageFallbackFiles ?? []).map((f) => storyCoverUrl(f)),
  ];
  return [...new Set(urls)];
}

export function StoryCoverImage({
  story,
  className,
  loading = "eager",
}: {
  story: Pick<Story, "coverImageFile" | "coverImageFallbackFiles">;
  className?: string;
  /** Default `eager` so hero/thumbnail URLs always request (shows in DevTools Network; lazy can delay far-below-fold). */
  loading?: "eager" | "lazy";
}) {
  const urls = coverChain(story);
  const [index, setIndex] = useState(0);

  return (
    <img
      className={className}
      src={urls[index]}
      alt=""
      loading={loading}
      decoding="async"
      onError={() =>
        setIndex((i) => {
          const next = i + 1;
          return next < urls.length ? next : i;
        })
      }
    />
  );
}

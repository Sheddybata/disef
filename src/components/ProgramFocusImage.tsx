import { useCallback, useState } from "react";
import type { ProgramImageSource } from "@/data/site";
import { programFocusImageUrl } from "@/data/site";
import { PlaceholderImage } from "@/components/PlaceholderImage";

type ProgramFocusImageProps = {
  program: ProgramImageSource;
  /** Passed to fallback placeholder only. */
  label?: string;
};

export function ProgramFocusImage({ program, label }: ProgramFocusImageProps) {
  const [failed, setFailed] = useState(false);
  const src = programFocusImageUrl(program);
  const onError = useCallback(() => setFailed(true), []);

  if (failed) {
    return <PlaceholderImage label={label ?? program.title} ratio="16/9" className="focus-card-media" />;
  }

  return (
    <div className="program-focus-image-wrap focus-card-media">
      <img src={src} alt="" loading="lazy" decoding="async" onError={onError} />
    </div>
  );
}

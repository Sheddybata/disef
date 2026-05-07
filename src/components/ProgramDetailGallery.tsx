import { useCallback, useState } from "react";
import { programGalleryImageUrl } from "@/data/site";
import { PlaceholderImage } from "@/components/PlaceholderImage";

type ProgramDetailGalleryProps = {
  files: readonly [string, string];
};

function GallerySlot({ file, label }: { file: string; label: string }) {
  const [failed, setFailed] = useState(false);
  const onError = useCallback(() => setFailed(true), []);

  if (failed) {
    return <PlaceholderImage label={label} ratio="4/3" className="program-detail-gallery__fallback" />;
  }

  return (
    <div className="program-detail-gallery__figure">
      <div className="program-detail-gallery__frame">
        <img src={programGalleryImageUrl(file)} alt="" loading="lazy" decoding="async" onError={onError} />
      </div>
    </div>
  );
}

export function ProgramDetailGallery({ files }: ProgramDetailGalleryProps) {
  return (
    <div className="program-detail-gallery stack">
      <GallerySlot file={files[0]} label="Photo 1" />
      <GallerySlot file={files[1]} label="Photo 2" />
    </div>
  );
}

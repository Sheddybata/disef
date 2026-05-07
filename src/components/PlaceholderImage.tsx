type Ratio = "16/9" | "4/3" | "1/1" | "21/9";

type PlaceholderImageProps = {
  label: string;
  ratio?: Ratio;
  className?: string;
};

/** Visual placeholder until real photos are provided — no external requests. */
export function PlaceholderImage({ label, ratio = "16/9", className }: PlaceholderImageProps) {
  return (
    <div
      className={["placeholder-image", className].filter(Boolean).join(" ")}
      style={{ aspectRatio: ratio.replace("/", " / ") }}
      role="img"
      aria-label={`${label} — image pending`}
    >
      <div className="placeholder-image-inner">
        <span className="placeholder-label">{label}</span>
        <span className="placeholder-hint">Asset pending</span>
      </div>
    </div>
  );
}

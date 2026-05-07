/** Footer social icons — paths from [Simple Icons](https://simpleicons.org) (CC0); inherit `currentColor` from `.social-link`. */

import type { SimpleIcon } from "simple-icons";
import { siFacebook, siInstagram, siX, siYoutube } from "simple-icons";

function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={24} height={24} aria-hidden>
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

export function IconYouTube({ className }: { className?: string }) {
  return <BrandIcon icon={siYoutube} className={className} />;
}

export function IconInstagram({ className }: { className?: string }) {
  return <BrandIcon icon={siInstagram} className={className} />;
}

export function IconFacebook({ className }: { className?: string }) {
  return <BrandIcon icon={siFacebook} className={className} />;
}

export function IconX({ className }: { className?: string }) {
  return <BrandIcon icon={siX} className={className} />;
}

const icons = {
  YouTube: IconYouTube,
  Instagram: IconInstagram,
  Facebook: IconFacebook,
  X: IconX,
} as const;

export type SocialLabel = keyof typeof icons;

export function SocialFooterIcon({ label }: { label: string }) {
  const Icon = icons[label as SocialLabel];
  if (!Icon) return null;
  return <Icon className="social-link-icon-svg" />;
}

import { useDonateModal } from "./DonateModal";

function HeartIcon() {
  return (
    <svg className="donate-fab-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        fill="currentColor"
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.44C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      />
    </svg>
  );
}

export function DonateFab() {
  const { openDonate } = useDonateModal();
  return (
    <button type="button" className="donate-fab" onClick={openDonate} aria-haspopup="dialog">
      <HeartIcon />
      <span className="donate-fab-label">Donate</span>
    </button>
  );
}

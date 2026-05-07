import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent,
} from "react";
import { Link } from "react-router-dom";
import { DONATION } from "@/data/site";

const Ctx = createContext<{ openDonate: () => void } | null>(null);

export function useDonateModal() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDonateModal must be used within DonateModalProvider");
  return v;
}

export function DonateModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDonate = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openDonate }), [openDonate]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <DonateModalDialog open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.setAttribute("readonly", "");
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function CopyIcon() {
  return (
    <svg className="donate-modal-copy-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        fill="currentColor"
        d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"
      />
    </svg>
  );
}

function DonateModalDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  /** Shown state: drives CSS transition (open prop can still be true while animating out). */
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) setShown(false);
  }, [open]);

  const requestClose = useCallback(() => {
    setShown(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement;
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(t);
      prev?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, requestClose]);

  const onOverlayTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== overlayRef.current) return;
    if (e.propertyName !== "opacity") return;
    if (!shown) onClose();
  };

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(DONATION.accountNumber);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }, []);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className={`donate-modal-overlay ${shown ? "donate-modal-overlay--visible" : ""}`}
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) requestClose();
      }}
      onTransitionEnd={onOverlayTransitionEnd}
      role="presentation"
    >
      <div
        className={`donate-modal-panel ${shown ? "donate-modal-panel--visible" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="donate-modal-header">
          <h2 id={titleId} className="donate-modal-title">
            Donate
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="donate-modal-close"
            onClick={requestClose}
            aria-label="Close donation dialog"
          >
            ×
          </button>
        </div>
        <div className="donate-modal-body">
          <p>
            Gifts of any size bring hope—meals at an orphanage, scholarships, medical supplies, and training materials.
            Every contribution is stewarded toward programs; we are committed to accountability and clarity.
          </p>
          <h3 className="donate-modal-subhead">Bank transfer</h3>
          <dl className="donate-modal-dl">
            <div>
              <dt>Account name</dt>
              <dd>{DONATION.accountName}</dd>
            </div>
            <div>
              <dt>Bank</dt>
              <dd>{DONATION.bankName}</dd>
            </div>
            <div className="donate-modal-account-row">
              <div>
                <dt>Account number</dt>
                <dd className="donate-modal-mono">{DONATION.accountNumber}</dd>
              </div>
              <button
                type="button"
                className="donate-modal-copy"
                onClick={handleCopy}
                aria-label={`Copy account number ${DONATION.accountNumber}`}
              >
                <CopyIcon />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </dl>
          <p className="donate-modal-foot muted small">
            Always verify account details through official channels before large transfers. A formal receipting process can
            be described here when available.
          </p>
          <p className="donate-modal-more">
            <Link className="text-link" to="/get-involved#donate" onClick={onClose}>
              More ways to give on Get involved
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

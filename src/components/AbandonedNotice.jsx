import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const replacementUrl = "https://anipriv8.online";

const AbandonedNotice = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="abandoned-notice" role="dialog" aria-modal="true" aria-labelledby="abandoned-notice-title">
      <div className="abandoned-notice__backdrop" aria-hidden="true" />
      <section className="abandoned-notice__panel">
        <button
          className="abandoned-notice__close"
          type="button"
          aria-label="Close notice"
          onClick={() => setIsOpen(false)}
        >
          <X size={18} strokeWidth={2.5} />
        </button>
        <p className="abandoned-notice__eyebrow">Peachnime update</p>
        <h1 id="abandoned-notice-title">Peachnime is abandoned</h1>
        <p className="abandoned-notice__copy">
          This site is no longer maintained. Please use AniPriv8 instead for the latest experience.
        </p>
        <a
          className="abandoned-notice__link"
          href={replacementUrl}
          target="_blank"
          rel="noreferrer"
        >
          Visit anipriv8.online
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </a>
        <p className="abandoned-notice__url">anipriv8.online</p>
      </section>
    </div>
  );
};

export default AbandonedNotice;

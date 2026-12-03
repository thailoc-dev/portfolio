import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { UI_COPY, type Locale } from '../data/portfolio';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  locale: Locale;
  onClose: () => void;
}

export function ImageLightbox({ image, locale, onClose }: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 10);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <span className="lightbox-title">{image.title}</span>
          <button
            ref={closeRef}
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={UI_COPY.work.close[locale]}
          >
            <X size={15} />
            <span>{UI_COPY.work.close[locale]}</span>
          </button>
        </div>
        <img src={image.src} alt={image.alt} className="lightbox-img" />
        {image.alt ? <div className="lightbox-caption">{image.alt}</div> : null}
      </div>
    </div>
  );
}

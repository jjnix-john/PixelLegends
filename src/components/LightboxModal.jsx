import React, { useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';

export function LightboxModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 animate-pixel-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || 'Image preview'}
    >
      <div
        className="pixel-box max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between px-4 py-3 border-b-2"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <div className="flex items-center gap-2 font-pixel-ui text-xs sm:text-sm truncate pr-3">
            <ZoomIn className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="truncate">{image.alt || 'Visual Artifact'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-rose-500 text-slate-950 px-2.5 py-1 text-xs shrink-0"
          >
            <X className="w-4 h-4" />
            ESC
          </button>
        </div>

        <div className="overflow-auto flex-1 bg-slate-950 flex items-center justify-center p-2 sm:p-4">
          <img
            src={image.src}
            alt={image.alt}
            className="max-w-full max-h-[72vh] object-contain"
          />
        </div>

        {image.caption && (
          <div
            className="px-4 py-3 text-xs sm:text-sm leading-relaxed border-t-2"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-inset)',
              color: 'var(--text-secondary)',
            }}
          >
            {image.caption}
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { Maximize2 } from 'lucide-react';

export function SectionHeader({ partTag, title, subtitle, accentColor = 'var(--accent-gold)', icon: Icon }) {
  return (
    <div className="mb-8 animate-pixel-in">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className="pixel-tag uppercase text-slate-950 font-bold"
          style={{ backgroundColor: accentColor }}
        >
          {Icon && <Icon className="w-3.5 h-3.5" />}
          {partTag}
        </span>
        <span className="font-pixel-micro text-[10px] tracking-widest uppercase opacity-70">
          PIXEL LEGENDS · BSIT-4B
        </span>
      </div>
      <h2 className="font-pixel-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base max-w-3xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
      <div className="pixel-divider mt-5" />
    </div>
  );
}

export function PixelCard({ children, className = '', accentTop }) {
  return (
    <div className={`pixel-box relative ${className}`}>
      {accentTop && (
        <div className="h-1.5 w-full" style={{ backgroundColor: accentTop }} />
      )}
      {children}
    </div>
  );
}

export function PixelArtFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-video',
  pixelated = true,
  onZoom,
  badge,
}) {
  return (
    <figure className="pixel-box-sm overflow-hidden group">
      <div
        className={`relative ${aspectClass} overflow-hidden bg-slate-950 ${onZoom ? 'cursor-zoom-in' : ''}`}
        onClick={() => onZoom && onZoom({ src, alt, caption })}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            pixelated ? 'pixelated' : ''
          }`}
        />
        {badge && (
          <span className="absolute top-3 left-3 pixel-tag bg-slate-950/90 text-amber-300 text-[10px]">
            {badge}
          </span>
        )}
        {onZoom && (
          <button
            type="button"
            aria-label={`Zoom image: ${alt}`}
            className="absolute bottom-3 right-3 pixel-btn bg-slate-950/90 text-amber-300 px-2.5 py-1.5 text-[10px] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onZoom({ src, alt, caption });
            }}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            ZOOM
          </button>
        )}
      </div>
      {caption && (
        <figcaption
          className="px-3.5 py-2.5 text-xs leading-relaxed border-t-2"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-inset)',
            color: 'var(--text-secondary)',
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function PixelStatBar({ label, value, color = '#f59e0b' }) {
  const segments = 10;
  const filled = Math.round((value / 100) * segments);
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-pixel-ui mb-1">
        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ color }}>{value}/100</span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className="h-2.5 border border-black/60 transition-all"
            style={{
              backgroundColor: i < filled ? color : 'var(--bg-inset)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

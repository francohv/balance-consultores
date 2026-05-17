"use client";

import { useState } from "react";

/**
 * Imagen con fallback de marca.
 * Si la imagen no carga, muestra un placeholder sobrio en vez de un hueco.
 */
export default function BCImage({
  src,
  alt,
  className = "",
  fallbackLabel = "Balance Consultores",
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-bc-mist ${className}`}
      >
        <div className="flex flex-col items-center gap-2 text-bc-gray">
          <span className="h-px w-8 bg-bc-blue/50" />
          <span className="font-mono text-xs uppercase tracking-eyebrow">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

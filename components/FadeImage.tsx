"use client";

import { useState } from "react";

// An <img> that shows a shimmering placeholder until it has loaded, then fades in.
// Used for mentor/judge photos and sponsor/partner logos.
export function FadeImage({ src, alt, className = "", wrapperClassName = "" }: { src: string; alt: string; className?: string; wrapperClassName?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span className={`relative block ${wrapperClassName}`}>
      {!loaded && !failed && <span aria-hidden className="skeleton absolute inset-0 rounded-[inherit]" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </span>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { unsplash } from "@/lib/places";

/**
 * Remote photo with responsive sizes and a graceful fallback: if the image fails,
 * the container keeps its dark background instead of showing a broken icon.
 */
export function Photo({ id, alt, className = "", priority = false, sizes = "(max-width: 768px) 100vw, 50vw" }: {
  id: string; alt: string; className?: string; priority?: boolean; sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span aria-hidden className={`block bg-night-soft ${className}`} />;
  return (
    <img
      src={unsplash(id, 1200)}
      srcSet={[480, 800, 1200, 1800].map((w) => `${unsplash(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

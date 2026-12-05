"use client";
import { useEffect, useRef } from "react";
import { vid } from "@/lib/content";

/**
 * Muted looping video clip that only downloads and plays while it is on screen.
 * The poster frame (same name, .jpg) shows until it starts, and for crawlers.
 */
export function Clip({
  name,
  label,
  className,
  style,
  decorative = false,
}: {
  name: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  decorative?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.src = vid(`${name}.mp4`);
          v.play().catch(() => {});
        } else if (!v.paused) v.pause();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [name]);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={vid(`${name}.jpg`)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    />
  );
}

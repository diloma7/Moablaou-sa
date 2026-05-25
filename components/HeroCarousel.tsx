"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  interval?: number;
  transition?: number;
};

export default function HeroCarousel({
  images,
  interval = 6000,
  transition = 1000,
}: Props) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(true);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!isIntersecting) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isIntersecting, images.length, interval, prefersReducedMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden">
      {images.map((src, i) => {
        const visible = i === index;
        return (
          <div
            key={src + i}
            className="absolute inset-0"
            style={{
              opacity: visible ? 1 : 0,
              transitionProperty: "opacity",
              transitionDuration: `${transition}ms`,
              transitionTimingFunction: "ease-in-out",
            }}
            aria-hidden={!visible}
          >
            <Image
              src={src}
              alt={`background-${i}`}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority={i === 0}
              loading={i < 2 ? "eager" : "lazy"}
            />
          </div>
        );
      })}
    </div>
  );
}

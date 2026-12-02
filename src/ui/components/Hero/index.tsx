"use client";
// @subframe/sync-disable
/*
 * Hero carousel behaviour. The look lives in Subframe (Hero.tsx, synced, never edited).
 * - Slides sit side by side in a horizontal track, one slide per view.
 * - Desktop: the track can't be scrolled by hand; the arrow buttons move it.
 * - Tablet and mobile (tablet-sm and down): swipe, with scroll snapping. Arrows are hidden by the design.
 * - The active indicator follows the visible slide. Back is disabled on the first slide, next on the last.
 * - Reduced motion: slides jump instead of gliding.
 */

import React from "react";
import Link from "next/link";
import { Hero as HeroComponent } from "./Hero";

export interface HeroSlide {
  heading: string;
  ctaLabel: string;
  image: string;
  href: string;
}

export interface HeroProps
  extends Omit<React.ComponentProps<typeof HeroComponent>, "children" | "indicators" | "arrows"> {
  slides: HeroSlide[];
}

function HeroCarousel({ slides, ...otherProps }: HeroProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(0);
  const last = slides.length - 1;

  // Keep the active index in step with the scroll position (arrows and swipes alike).
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = track.clientWidth || 1;
        setIndex(Math.min(last, Math.max(0, Math.round(track.scrollLeft / width))));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, [last]);

  const goTo = React.useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.min(last, Math.max(0, next));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: target * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
    },
    [last]
  );

  return (
    <HeroComponent
      role="region"
      aria-roledescription="Karusell"
      aria-label="Innehållskarusell"
      {...otherProps}
      indicators={
        <div role="group" aria-label="Framsteg i karusellen" className="flex items-center gap-1">
          {slides.map((slide, i) => (
            <HeroComponent.Indicator key={slide.href + i} active={i === index} aria-current={i === index} />
          ))}
        </div>
      }
      arrows={
        slides.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Föregående vy"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="rounded-full focus-visible:outline-1 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:cursor-default"
            >
              <HeroComponent.Arrow direction="prev" disabled={index === 0} />
            </button>
            <button
              type="button"
              aria-label="Nästa vy"
              disabled={index === last}
              onClick={() => goTo(index + 1)}
              className="rounded-full focus-visible:outline-1 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:cursor-default"
            >
              <HeroComponent.Arrow disabled={index === last} />
            </button>
          </>
        ) : null
      }
    >
      <div
        ref={trackRef}
        aria-live="polite"
        className="flex h-full w-full snap-x snap-mandatory overflow-x-hidden overscroll-x-contain scrollbar-none tablet-sm:overflow-x-auto"
      >
        {slides.map((slide, i) => (
          <Link
            key={slide.href + i}
            href={slide.href}
            role="group"
            aria-roledescription="Vy"
            aria-label={`Vy ${i + 1} av ${slides.length}: ${slide.heading}`}
            className="flex h-full w-full shrink-0 snap-start snap-always rounded-border-radius-lg focus-visible:outline-1 focus-visible:outline-focus focus-visible:-outline-offset-2"
          >
            <HeroComponent.Slide heading={slide.heading} ctaLabel={slide.ctaLabel} image={slide.image} />
          </Link>
        ))}
      </div>
    </HeroComponent>
  );
}

export const Hero = Object.assign(HeroCarousel, {
  Slide: HeroComponent.Slide,
  Indicator: HeroComponent.Indicator,
  Arrow: HeroComponent.Arrow,
});

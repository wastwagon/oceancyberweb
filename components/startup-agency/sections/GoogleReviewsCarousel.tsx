"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import type { GooglePlaceReview } from "@/lib/google-places-stats";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;
/** Desktop = 4 cards at a glance from lg (1024px). */
const LG_BREAKPOINT = 1024;
const MD_BREAKPOINT = 768;

function useSlidesPerView() {
  const [slidesPerView, setSlidesPerView] = useState(1);

  useEffect(() => {
    const md = window.matchMedia(`(min-width: ${MD_BREAKPOINT}px)`);
    const lg = window.matchMedia(`(min-width: ${LG_BREAKPOINT}px)`);
    const update = () => {
      if (lg.matches) setSlidesPerView(4);
      else if (md.matches) setSlidesPerView(2);
      else setSlidesPerView(1);
    };
    update();
    md.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, []);

  return slidesPerView;
}

type Props = {
  reviews: GooglePlaceReview[];
  className?: string;
  /** Larger typography and padding on the dedicated /reviews page */
  size?: "default" | "large";
};

function StarRow({ rating, className }: { rating: number; className?: string }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "text-sm leading-none",
            i < fullStars || (i === fullStars && hasHalf)
              ? "text-sa-primary"
              : "text-sa-muted/25",
          )}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function CarouselReviewCard({
  review,
  size,
  compact,
}: {
  review: GooglePlaceReview;
  size: "default" | "large";
  compact?: boolean;
}) {
  const large = size === "large" && !compact;

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden border border-sa-border/80 bg-gradient-to-br from-sa-surface/80 via-sa-surface/50 to-sa-bg/40 backdrop-blur-sm",
        compact
          ? "min-h-[200px] rounded-2xl p-4 md:min-h-[210px]"
          : "min-h-[240px] rounded-[28px] p-5 md:min-h-[260px] md:p-6",
        large && "md:min-h-[300px] md:p-10",
      )}
    >
      <Quote
        className={cn(
          "pointer-events-none absolute -right-2 -top-2 text-sa-primary/[0.07]",
          compact ? "h-14 w-14" : "h-20 w-20",
        )}
        aria-hidden
      />

      <div className="relative flex items-start justify-between gap-2">
        <StarRow rating={review.rating} className={large ? "origin-left scale-110" : undefined} />
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full border border-sa-border/60 bg-sa-bg/50 font-medium text-sa-muted",
            compact ? "min-h-7 px-2 text-xs" : "min-h-8 px-2.5 text-xs",
          )}
        >
          <FcGoogle className="h-3.5 w-3.5" aria-hidden />
          Google
        </span>
      </div>

      <blockquote
        className={cn(
          "relative flex-1 leading-relaxed text-sa-muted/95",
          compact ? "mt-3 line-clamp-4 text-sm" : "mt-4 text-sm",
          large && "md:text-base lg:text-lg",
        )}
      >
        &ldquo;{review.quote}&rdquo;
      </blockquote>

      <footer
        className={cn(
          "relative flex items-center border-t border-sa-border/50",
          compact ? "mt-3 gap-2.5 pt-3" : "mt-4 gap-3 pt-4",
        )}
      >
        {review.profilePhotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.profilePhotoUrl}
            alt=""
            width={compact ? 32 : 40}
            height={compact ? 32 : 40}
            className={cn(
              "shrink-0 rounded-full object-cover ring-2 ring-sa-primary/20",
              compact ? "h-8 w-8" : "h-10 w-10",
            )}
          />
        ) : (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-full bg-white font-heading font-bold text-black ring-2 ring-sa-primary/20",
              compact ? "h-8 w-8 text-[10px]" : "h-10 w-10 text-xs",
            )}
          >
            {review.initials}
          </div>
        )}
        <div className="min-w-0">
          {review.authorUrl ? (
            <Link
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-sm font-bold text-white transition hover:text-sa-primary"
            >
              {review.name}
            </Link>
          ) : (
            <p className="truncate text-sm font-bold text-white">{review.name}</p>
          )}
          <p className="truncate text-xs text-sa-muted">{review.role}</p>
        </div>
      </footer>
    </article>
  );
}

function visibleReviewIndices(active: number, count: number, slidesPerView: number): number[] {
  return Array.from({ length: slidesPerView }, (_, offset) => (active + offset) % count);
}

export function GoogleReviewsCarousel({ reviews, className, size = "default" }: Props) {
  const reduceMotion = useReducedMotion();
  const slidesPerView = useSlidesPerView();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(0);
  const count = reviews.length;
  const compact = slidesPerView >= 4 || size !== "large";

  const goTo = useCallback(
    (index: number, dir?: number) => {
      if (count < 1) return;
      setDirection(dir ?? (index > active ? 1 : -1));
      setActive(((index % count) + count) % count);
    },
    [active, count],
  );

  const goNext = useCallback(() => goTo(active + 1, 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1, -1), [active, goTo]);

  useEffect(() => {
    if (count < 2 || reduceMotion || paused) return;
    const timer = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [count, goNext, paused, reduceMotion]);

  if (count === 0) return null;

  const visibleCount = Math.min(slidesPerView, count);
  const indices = visibleReviewIndices(active, count, visibleCount);
  const showNav = count > slidesPerView;

  const slideVariants = {
    enter: (dir: number) => ({
      x: reduceMotion ? 0 : dir >= 0 ? 28 : -28,
      opacity: reduceMotion ? 1 : 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: reduceMotion ? 0 : dir >= 0 ? -28 : 28,
      opacity: reduceMotion ? 1 : 0,
    }),
  };

  return (
    <div
      className={cn("relative w-full", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Google reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" custom={direction}>
            {indices.map((reviewIndex, slot) => (
              <motion.div
                key={`${reviewIndex}-${active}-${slot}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 touch-pan-y"
                drag={slidesPerView === 1 && !reduceMotion ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (slidesPerView !== 1) return;
                  const swipe = info.offset.x + info.velocity.x * 0.15;
                  if (swipe < -60) goNext();
                  else if (swipe > 60) goPrev();
                }}
              >
                <CarouselReviewCard
                  review={reviews[reviewIndex]!}
                  size={size}
                  compact={compact || slidesPerView >= 4}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {showNav ? (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="sa-pressable flex h-9 w-9 items-center justify-center rounded-full text-sa-muted transition hover:text-white"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Review slides">
            {reviews.map((review, i) => (
              <button
                key={`${review.name}-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Review ${i + 1} of ${count} by ${review.name}`}
                onClick={() => goTo(i, i > active ? 1 : -1)}
                className="sa-pressable flex h-9 w-9 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    i === active ? "h-1.5 w-6 bg-sa-primary" : "h-1.5 w-1.5 bg-sa-muted/30",
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            className="sa-pressable flex h-9 w-9 items-center justify-center rounded-full text-sa-muted transition hover:text-white"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

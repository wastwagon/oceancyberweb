"use client";

import Link from "next/link";
import { getGoogleBusinessProfileUrl } from "@/lib/startup-agency/google-business";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { GoogleReviewsCarousel } from "@/components/startup-agency/sections/GoogleReviewsCarousel";
import type { GooglePlaceReview, GooglePlaceStats } from "@/lib/google-places-stats";

type Props = {
  googleStats: GooglePlaceStats;
  googleReviews: GooglePlaceReview[];
};

export function SaTestimonialsSection({ googleStats, googleReviews }: Props) {
  const profileUrl = getGoogleBusinessProfileUrl();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-b border-sa-border bg-sa-bg py-8 outline-none md:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[100vw] px-4 sm:px-6 md:px-8 lg:px-10">
        <SaSectionHeader
          className="mb-4 md:mb-5"
          eyebrow="Reviews"
          title="What clients say on Google"
          subtitle={`${googleStats.rating.toFixed(1)}★ from ${googleStats.reviewCount} Google reviews — Accra website and app clients.`}
        />

        {googleReviews.length === 0 ? (
          <p className="mx-auto max-w-xl text-center text-sm text-sa-muted">
            Recent excerpts appear when Google Places is configured.{" "}
            <Link
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sa-text-link font-medium"
            >
              Read reviews on Google
            </Link>
            .
          </p>
        ) : (
          <>
            <GoogleReviewsCarousel reviews={googleReviews} />
            <p className="mx-auto mt-4 max-w-lg text-center text-sm text-sa-muted">
              <Link href="/reviews" className="sa-text-link">
                View all Google reviews
              </Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}

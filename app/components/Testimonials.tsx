import Image from "next/image";
import GoogleG from "./GoogleG";
import ReviewWall from "./ReviewWall";
import { COMPANY } from "../lib/company";

export default function Testimonials({ bg = "bg-surface" }: { bg?: string } = {}) {
  const rating = COMPANY.rating.replace("★", "");

  return (
    <section className={`${bg} py-20 sm:py-28`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="text-sm font-bold text-brand-red">Customer reviews</span>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-medium leading-tight text-foreground sm:text-[2.6rem]">
              Trusted by families and businesses across Jharkhand
            </h2>
            <a
              href={COMPANY.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-4 rounded-2xl border border-black/10 px-5 py-3 transition hover:border-black/25"
            >
              <GoogleG className="h-8 w-8" />
              <span className="font-display text-4xl font-medium leading-none text-foreground">{rating}</span>
              <span>
                <span className="block tracking-[0.15em] text-[#fbbc04]">★★★★★</span>
                <span className="block text-xs text-muted">{COMPANY.reviewCount} reviews on Google</span>
              </span>
            </a>
          </div>

          {/* Review QR — desktop only (you can't scan your own phone screen) */}
          <div className="hidden items-center gap-5 rounded-3xl bg-surface p-5 lg:flex">
            <Image src="/google-review-qr.png" alt="QR code to review Astral Solar on Google" width={821} height={821} className="h-32 w-32" />
            <div className="max-w-[12rem]">
              <p className="font-display text-lg font-medium leading-tight text-foreground">Scan to review us</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">Happy with your solar system? Your review helps other families.</p>
              <a
                href={COMPANY.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-full bg-foreground px-4 py-2 text-xs font-medium text-white transition hover:bg-black"
              >
                Write a review
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <ReviewWall />
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-black/[0.06] pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-muted">
            <span className="font-medium text-foreground">{rating} average</span> from {COMPANY.reviewCount} Google reviews · {COMPANY.customers} customers since{" "}
            {COMPANY.since}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={COMPANY.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand-red hover:underline">
              Read all reviews on Google →
            </a>
            <a
              href={COMPANY.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm font-medium text-foreground hover:border-foreground lg:hidden"
            >
              <GoogleG className="h-4 w-4" /> Write a review
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

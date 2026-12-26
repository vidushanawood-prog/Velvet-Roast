import { useState } from 'react';
import { ArrowDownRight, Coffee } from 'lucide-react';
import { HERO_MEDIA, SHOP_DETAILS } from '../data/menuData';

interface HeroProps {
  onReserveClick: () => void;
}

export default function Hero({ onReserveClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#140E0B]"
    >
      {/* Full-bleed background photograph with espresso fallback */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2A1D15] via-[#1A120E] to-[#0F0A08]">
            <Coffee className="h-16 w-16 text-[#D4AF72]/35" aria-hidden="true" />
          </div>
        )}
        {/* Measured layered scrim for strong cream-on-espresso contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#140E0B] via-[#140E0B]/55 to-[#140E0B]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#140E0B]/88 via-[#140E0B]/42 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-14 pt-36 md:px-10 md:pb-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium tracking-[0.18em] text-[#D4AF72]">
            West Village Roastery · Est. 2018
          </p>

          <h1 className="font-display text-[clamp(2.65rem,5.2vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.015em] text-[#FAF6F0]">
            Small-batch espresso,
            <br className="hidden sm:inline" /> poured without hurry.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#E5D9C7] md:text-lg">
            Single-estate harvests roasted twice weekly in brass drums, extracted to order in a quiet candlelit room built for lingering conversation.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onReserveClick}
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#D4AF72] px-8 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#140E0B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8C991] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF72] whitespace-nowrap shrink-0"
            >
              <span>Reserve a Table</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href="#menu"
              className="gold-underline inline-flex min-h-[44px] items-center text-sm font-medium tracking-[0.03em] text-[#F3ECE1] transition-colors duration-200 hover:text-[#D4AF72] whitespace-nowrap shrink-0"
            >
              Explore the Signature Menu
            </a>
          </div>
        </div>

        {/* Quiet bottom-rule location & hours strip */}
        <div className="mt-16 flex flex-col gap-3 border-t border-[#D4AF72]/20 pt-6 text-xs text-[#C8BBA8] sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p>
            <span>{SHOP_DETAILS.addressLine1}</span>
            <span className="mx-2.5 text-[#D4AF72]/60" aria-hidden="true">·</span>
            <span>{SHOP_DETAILS.addressLine2}</span>
          </p>
          <p className="tabular-nums">
            <span>{SHOP_DETAILS.hoursWeekday}</span>
            <span className="mx-2.5 text-[#D4AF72]/60" aria-hidden="true">·</span>
            <span>{SHOP_DETAILS.hoursWeekend}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

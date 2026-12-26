import { useState } from 'react';
import { Coffee } from 'lucide-react';
import {
  filterTastingMenu,
  formatPrice,
  MENU_CATEGORIES,
  MenuCategory,
  SIGNATURE_MENU,
  SignatureItem,
  TASTING_MENU,
} from '../data/menuData';

function SignatureCard({ item }: { item: SignatureItem }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#D4AF72]/16 bg-[#1A120E] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D4AF72]/45">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#221812]">
        {!imageError ? (
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#261B14] to-[#140E0B] text-[#D4AF72]/50">
            <Coffee className="h-10 w-10" aria-hidden="true" />
            <span className="text-xs text-[#C8BBA8]">{item.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-[0.06em] text-[#B0A08C]">
          <span>{item.origin}</span>
          <span className="mx-2 text-[#D4AF72]/60" aria-hidden="true">·</span>
          <span>{item.size}</span>
        </p>

        <div className="mt-2.5 flex items-baseline justify-between gap-4 md:min-h-[3.5rem]">
          <h3 className="font-display text-[23px] font-semibold leading-[1.15] text-[#FAF6F0] transition-colors duration-200 group-hover:text-[#E8C991]">
            {item.name}
          </h3>
          <span className="shrink-0 text-base font-semibold tabular-nums text-[#D4AF72]">
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="mt-3 text-sm leading-[1.65] text-[#C8BBA8]">{item.description}</p>

        <div className="mt-auto pt-6">
          <p className="border-t border-[#D4AF72]/12 pt-4 text-xs tracking-[0.02em] text-[#B0A08C]">
            {item.notes}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const visibleItems = filterTastingMenu(TASTING_MENU, activeCategory);

  return (
    <section
      id="menu"
      className="relative w-full border-t border-[#D4AF72]/14 bg-[#140E0B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF72]">
              The Signature Menu
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.15rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#FAF6F0]">
              Three house pours that define our bar.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.7] text-[#C8BBA8]">
            Prepared to order with mineral-filtered water, freshly milled single-origin lots, and house-steeped infusions.
          </p>
        </div>

        {/* 3-Column Photographic Signature Grid */}
        <div
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3"
          data-testid="signature-menu-grid"
        >
          {SIGNATURE_MENU.map((item) => (
            <SignatureCard key={item.id} item={item} />
          ))}
        </div>

        {/* Curated Full Tasting Ledger with Filter Tabs */}
        <div className="mt-24 border-t border-[#D4AF72]/20 pt-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#FAF6F0]">
                From the Bar &amp; Bakehouse
              </h3>
              <p className="mt-1.5 text-sm text-[#B0A08C]">
                Explore daily espresso classics, hand-poured carafes, and laminated morning pastries.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter menu offerings"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-[#D4AF72]/20 bg-[#1A120E] p-1"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] cursor-pointer rounded-sm px-4 py-1.5 text-xs font-medium tracking-[0.04em] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF72] ${
                      isActive
                        ? 'bg-[#D4AF72] text-[#140E0B] font-semibold'
                        : 'text-[#C8BBA8] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Clean Ledger Grid */}
          <div
            className="mt-10 grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2 lg:grid-cols-3"
            role="tabpanel"
            aria-label={`${activeCategory} menu items`}
            data-testid="tasting-menu-list"
          >
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col border-b border-[#D4AF72]/15 py-6 transition-colors duration-200 hover:border-[#D4AF72]/45"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-display text-xl font-semibold text-[#FAF6F0] transition-colors duration-200 group-hover:text-[#D4AF72]">
                    {item.name}
                  </h4>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[#D4AF72]">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#B0A08C]">{item.meta}</p>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#C8BBA8]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

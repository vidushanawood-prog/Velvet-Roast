import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { CRAFT_PILLARS, STORY_MEDIA } from '../data/menuData';

function EditorialImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#261B14] to-[#140E0B] text-[#D4AF72]/40 ${className}`}
      >
        <Coffee className="h-12 w-12" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative w-full border-t border-[#D4AF72]/14 bg-[#1A120E] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Asymmetric 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF72]">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.15rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F0]">
              Roasted in small drums. Served at a quieter pace.
            </h2>

            <p className="mt-6 text-base leading-[1.75] text-[#E5D9C7]">
              Velvet Roast began in 2018 inside a narrow brick carriage house with a single twelve-kilogram roaster and eight counter stools. Our promise was simple: treat seasonal coffee with the patience of a fine cellar and the warmth of a neighborhood parlor.
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-[#C8BBA8]">
              Every morning before dawn, we dial in the humidity, roast weight, and water chemistry for each single-estate lot. By noon, sunlight hits the walnut bar and the brass kettles are singing softly behind the glass.
            </p>

            {/* Quiet Founder Sign-off */}
            <div className="mt-9 border-t border-[#D4AF72]/20 pt-6">
              <p className="font-display text-2xl italic text-[#F3ECE1]">
                “Great coffee should never ask you to rush.”
              </p>
              <p className="mt-2 text-xs tracking-[0.06em] text-[#B0A08C]">
                Clara Henderson · Founder &amp; Head Roaster
              </p>
            </div>
          </div>

          {/* Right Media Pair */}
          <div id="roastery" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <figure className="group flex flex-col overflow-hidden rounded-sm border border-[#D4AF72]/16 bg-[#140E0B] sm:mb-8">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <EditorialImage
                  src={STORY_MEDIA.roastery.src}
                  alt={STORY_MEDIA.roastery.alt}
                />
              </div>
              <figcaption className="border-t border-[#D4AF72]/12 px-5 py-3.5 text-xs text-[#C8BBA8] whitespace-nowrap truncate">
                Twice-weekly · 12 kg drum batches
              </figcaption>
            </figure>

            <figure className="group flex flex-col overflow-hidden rounded-sm border border-[#D4AF72]/16 bg-[#140E0B] sm:mt-8">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <EditorialImage
                  src={STORY_MEDIA.pourOver.src}
                  alt={STORY_MEDIA.pourOver.alt}
                />
              </div>
              <figcaption className="border-t border-[#D4AF72]/12 px-5 py-3.5 text-xs text-[#C8BBA8] whitespace-nowrap truncate">
                Slow-poured · Brass gooseneck
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3-Column Craftsmanship Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#D4AF72]/20 pt-12 md:grid-cols-3 md:gap-12">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.number} className="flex flex-col">
              <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                <span className="mr-2 tabular-nums text-[#D4AF72]">{pillar.number}</span>{' '}
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#C8BBA8]">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

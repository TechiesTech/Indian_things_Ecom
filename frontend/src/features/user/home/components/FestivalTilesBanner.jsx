import { useEffect, useState } from 'react';

const featuredCategories = [
  {
    category: 'state-crafts',
    title: 'GI Tagged Heritage Treasures',
    description: 'Pashmina, Blue Pottery, Kolhapuri & Tea',
    image: '/assets/images/state_kashmiri_pashmina_1790340488152.jpg',
    badge: '10% SBI Off',
    badgeTone: 'trust',
    action: 'Explore crafts',
  },
  {
    category: 'home-essentials',
    title: 'Starting ₹199 | Home Essentials',
    description: 'Free delivery on your first order',
    image: '/assets/images/tile_home_essentials_1790339965592.jpg',
    badge: 'Up to 40% off',
    badgeTone: 'offer',
    action: 'Shop home',
  },
  {
    category: 'sneakers',
    title: 'Under ₹499 | Trendy Sneakers',
    description: 'Top brands & everyday comfort',
    image: '/assets/images/tile_trendy_sneakers_1790339982691.jpg',
    badge: 'Festival Deal',
    badgeTone: 'offer',
    action: 'See footwear',
  },
  {
    category: 'state-crafts',
    title: 'Artisanal Pottery & Decor',
    description: 'Handpainted Jaipur & home accents',
    image: '/assets/images/state_jaipur_blue_pottery_1790340501420.jpg',
    badge: 'Verified Craft',
    badgeTone: 'trust',
    action: 'Explore decor',
  },
];

const liveEvents = [
  {
    id: 'festival-main',
    tag: 'LIVE NOW · LIMITED TIME',
    title: 'Great Indian Festival',
    subtitle:
      'Up to 70% off GI-tagged state crafts, home essentials, sneakers, and festive tech. Extra 10% instant discount with SBI cards.',
    image: '/assets/images/tile_festival_hero_1790340009092.jpg',
    overlay:
      'linear-gradient(90deg, rgba(43, 23, 14, 0.88) 0%, rgba(58, 31, 19, 0.56) 46%, rgba(58, 31, 19, 0.14) 100%)',
    accentDot: 'bg-amber-400',
    secondsLeft: 4 * 3600 + 15 * 60 + 4,
  },
  {
    id: 'lightning-tech',
    tag: 'LIGHTNING TECH DEALS · 78% OFF',
    title: 'Festive Audio & Smartwatches',
    subtitle:
      'Grab True Wireless Earbuds at ₹999 and Active Pro Smartwatches at ₹1,299 with prime FREE Delivery Tomorrow.',
    image: '/assets/images/tile_festival_hero_1790340009092.jpg',
    overlay:
      'linear-gradient(90deg, rgba(37, 20, 15, 0.90) 0%, rgba(57, 31, 20, 0.58) 48%, rgba(57, 31, 20, 0.16) 100%)',
    accentDot: 'bg-amber-400',
    secondsLeft: 4 * 3600 + 20 * 60 + 16,
  },
  {
    id: 'artisan-spotlight',
    tag: 'ARTISAN SPOTLIGHT · GI VERIFIED',
    title: 'Handcrafted State Treasures',
    subtitle:
      'Direct from Kashmir, Jaipur, Kolhapur & Assam artisans — authentic GI-tagged crafts with 7-day replacement guarantee.',
    image: '/assets/images/tile_festival_hero_1790340009092.jpg',
    overlay:
      'linear-gradient(90deg, rgba(46, 25, 16, 0.88) 0%, rgba(62, 34, 22, 0.56) 48%, rgba(62, 34, 22, 0.14) 100%)',
    accentDot: 'bg-amber-300',
    secondsLeft: 4 * 3600 + 19 * 60 + 11,
  },
];

function formatCountdown(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${hrs}h : ${mins}m : ${secs}s`;
}

export function FestivalTilesBanner({ onSelectCategory, selectedCategory, onHeadlineChange }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(liveEvents[0].secondsLeft);

  const currentEvent = liveEvents[activeIndex];

  useEffect(() => {
    onHeadlineChange?.(currentEvent.title);
  }, [currentEvent.title, onHeadlineChange]);

  useEffect(() => {
    setSecondsLeft(liveEvents[activeIndex].secondsLeft);
  }, [activeIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : liveEvents[activeIndex].secondsLeft));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  useEffect(() => {
    if (paused) return;
    const rotator = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % liveEvents.length);
    }, 6500);
    return () => window.clearInterval(rotator);
  }, [paused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + liveEvents.length) % liveEvents.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % liveEvents.length);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="brand-festival-hero relative isolate flex min-h-[calc(100vh-98px)] flex-col justify-between overflow-hidden pb-5"
    >
      {/* Layer 1: Festival photo + warm overlay */}
      <div
        aria-hidden="true"
        className="brand-festival-photo pointer-events-none absolute inset-x-0 top-0 bg-cover transition-all duration-700"
        style={{
          backgroundImage: `${currentEvent.overlay}, url('${currentEvent.image}')`,
          backgroundPosition: 'center 30%',
        }}
      />

      {/* Layer 2: Soft white glow along the bottom edge of the hero photo, sitting behind the cards */}
      <div
        aria-hidden="true"
        className="brand-festival-photo-fade pointer-events-none absolute inset-x-0 top-[44%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 68%, rgba(255,255,255,0.92) 100%)',
        }}
      />

      <div aria-hidden="true" className="brand-festival-card-backdrop pointer-events-none" />

      {/* Event header + live countdown + carousel controls */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col gap-5 px-4 pb-6 pt-8 text-white sm:gap-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide">
          <span className="inline-flex items-center gap-1.5 rounded bg-rose-950/60 px-2.5 py-1 text-white">
            <span className={`h-2 w-2 animate-pulse rounded-full ${currentEvent.accentDot}`} />
            {currentEvent.tag}
          </span>
          <span className="rounded bg-black/45 px-2.5 py-1 font-mono text-[11px] font-bold normal-case text-amber-300">
            Ends in {formatCountdown(secondsLeft)}
          </span>
        </div>

        <h1 className="text-[40px] font-extrabold leading-tight tracking-tight sm:text-[44px]">
          {currentEvent.title}
        </h1>

        <p className="max-w-2xl text-sm leading-5 text-white/95">
          {currentEvent.subtitle}
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous live event"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-sm font-bold text-white transition hover:bg-black/65"
          >
            &lsaquo;
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Live festival events">
            {liveEvents.map((ev, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={ev.title}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    active ? 'w-7 bg-amber-400' : 'w-2 bg-white/60 hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next live event"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-sm font-bold text-white transition hover:bg-black/65"
          >
            &rsaquo;
          </button>
        </div>
      </div>

      {/* 4-card grid sitting over the white glow and shortened brown backdrop */}
      <div className="festival-category-grid relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {featuredCategories.map((item) => {
          const isSelected = selectedCategory === item.category;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              aria-pressed={isSelected}
              className={`group flex min-h-[305px] flex-col rounded-lg border bg-white p-4 text-left text-slate-900 shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.22)] ${
                isSelected ? 'border-rose-600 ring-2 ring-rose-300/70' : 'border-transparent'
              }`}
            >
              <div className="min-h-[62px]">
                <span className="block text-[18px] font-bold leading-[22px] tracking-tight">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs leading-4 text-slate-600">
                  {item.description}
                </span>
              </div>

              <img
                src={item.image}
                alt=""
                className="mt-2 h-[178px] w-full rounded object-cover"
              />

              <span className="mt-auto flex items-center justify-between gap-2 pt-3">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-extrabold ${
                    item.badgeTone === 'offer'
                      ? 'bg-rose-800 text-white'
                      : 'bg-sky-100 text-sky-950'
                  }`}
                >
                  {item.badge}
                </span>
                <span className="text-xs font-bold text-amber-800 group-hover:text-amber-900">
                  {item.action}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
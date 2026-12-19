import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, LOCATIONS, PageRoute } from '../data/fleetData';
import { SafeImage } from './SafeImage';

interface HeroSlideshowProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSlideAction: (action: { type: 'vehicle'; vehicleId: string; promoCode?: string } | { type: 'route'; route: PageRoute; promoCode?: string }) => void;
  onQuickSearch: (criteria: { location: string; pickupDate: string; returnDate: string }) => void;
}

const SLIDE_DURATION_MS = 6500;

function formatDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().split('T')[0];
}

export function HeroSlideshow({
  onNavigate,
  onSelectSlideAction,
  onQuickSearch,
}: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const [location, setLocation] = useState(LOCATIONS[0].id);
  const [pickupDate, setPickupDate] = useState(() => formatDateOffset(1));
  const [returnDate, setReturnDate] = useState(() => formatDateOffset(4));
  const [dateError, setDateError] = useState('');

  const slideCount = HERO_SLIDES.length;

  const goTo = useCallback((index: number) => {
    setActiveIndex(((index % slideCount) + slideCount) % slideCount);
  }, [slideCount]);

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, slideCount, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPaused((p) => !p);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !returnDate || returnDate <= pickupDate) {
      setDateError('Return date must be after the pick-up date.');
      return;
    }
    setDateError('');
    onQuickSearch({ location, pickupDate, returnDate });
  };

  const activeSlide = HERO_SLIDES[activeIndex];
  const running = !isPaused && !isHovered;

  return (
    <section aria-label="Featured vehicles and promotional offers" className="relative bg-[#0B1220]">
      {/* Slideshow viewport */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[540px] sm:min-h-[580px] lg:h-[640px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
      >
        {/* Slide background layers */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                fallbackTitle={slide.title}
                loading="eager"
                className={`h-full w-full object-cover object-center ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
              />
              {/* Measured gradient scrims for crisp WCAG AA legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/90 via-[#0B1220]/60 to-[#0B1220]/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-transparent to-[#0B1220]/25"
              />
            </div>
          );
        })}

        {/* Foreground slide content */}
        <div className="relative z-20 mx-auto flex h-full min-h-[540px] sm:min-h-[580px] lg:min-h-0 max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-14 pb-8 lg:pt-20 lg:pb-10">
          <div key={activeSlide.id} className="max-w-2xl animate-slide-in my-auto py-4">
            <p className="text-sm font-medium text-blue-300 tracking-wide mb-3">
              {activeSlide.kicker}
            </p>
            <h1 className="font-display text-[clamp(2.1rem,4.4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white">
              {activeSlide.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              {activeSlide.subtitle}
            </p>
            <p className="mt-4 text-sm text-slate-300 font-medium">
              {activeSlide.offerLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onSelectSlideAction(activeSlide.primaryAction)}
                className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                {activeSlide.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(activeSlide.secondaryRoute)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white border-b border-white/40 pb-0.5 hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {activeSlide.secondaryCtaLabel}
              </button>
            </div>
          </div>

          {/* Slide controls & progress indicators */}
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid grid-cols-4 gap-3 sm:gap-5 w-full sm:max-w-lg" role="tablist" aria-label="Choose slide">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${slide.title}`}
                    onClick={() => goTo(idx)}
                    className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer py-1"
                  >
                    <span
                      className={`text-xs font-mono tabular-nums transition-colors ${
                        isActive ? 'text-white font-semibold' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="mt-2 block h-0.5 w-full bg-white/25 overflow-hidden">
                      {isActive ? (
                        <span
                          key={`${activeIndex}-${running}`}
                          style={{
                            animationDuration: `${SLIDE_DURATION_MS}ms`,
                            animationPlayState: running ? 'running' : 'paused',
                          }}
                          className="block h-full w-full bg-white animate-progress-bar"
                        />
                      ) : (
                        <span className="block h-full w-0 bg-white/70" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-end">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B1220]/40 text-white backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B1220]/40 text-white backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B1220]/40 text-white backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column quick availability strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <form onSubmit={handleQuickSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 items-end">
            <div className="space-y-1.5">
              <label htmlFor="quick-location" className="block text-xs font-medium text-slate-600">
                Pickup Location
              </label>
              <select
                id="quick-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quick-pickup" className="block text-xs font-medium text-slate-600">
                Pick-up Date
              </label>
              <input
                id="quick-pickup"
                type="date"
                value={pickupDate}
                min={formatDateOffset(0)}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  setDateError('');
                }}
                className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quick-return" className="block text-xs font-medium text-slate-600">
                Return Date
              </label>
              <input
                id="quick-return"
                type="date"
                value={returnDate}
                min={pickupDate || formatDateOffset(1)}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  setDateError('');
                }}
                className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-slate-800 cursor-pointer"
              >
                Check Availability
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
          {dateError && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-red-700">
              {dateError}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

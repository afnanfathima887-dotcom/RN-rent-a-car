import { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  PageRoute,
  PROMO_OFFERS,
  SERVICES,
  TESTIMONIALS,
  Vehicle,
  VehicleCategory,
  VEHICLES,
} from '../data/fleetData';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { SafeImage } from '../components/SafeImage';
import { VehicleCard } from '../components/VehicleCard';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onViewVehicle: (vehicle: Vehicle, promoCode?: string) => void;
  onReserveVehicle: (vehicleId: string, promoCode?: string) => void;
  onQuickSearch: (criteria: { location: string; pickupDate: string; returnDate: string }) => void;
  onCopyPromo: (code: string) => void;
  copiedCode: string | null;
}

const FILTER_TABS: { id: VehicleCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'hybrid-hatch', label: 'Hybrid Hatchbacks' },
  { id: 'sedan', label: 'Sedans' },
  { id: 'suv', label: 'SUVs' },
  { id: 'city', label: 'Compact City' },
];

export function HomePage({
  onNavigate,
  onViewVehicle,
  onReserveVehicle,
  onQuickSearch,
  onCopyPromo,
  copiedCode,
}: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>('all');

  const filteredVehicles = useMemo(() => {
    if (activeCategory === 'all') return VEHICLES;
    return VEHICLES.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  const handleSlideAction = (
    action: { type: 'vehicle'; vehicleId: string; promoCode?: string } | { type: 'route'; route: PageRoute; promoCode?: string }
  ) => {
    if (action.type === 'vehicle') {
      onReserveVehicle(action.vehicleId, action.promoCode);
    } else {
      onNavigate(action.route);
    }
  };

  const featuredOffers = PROMO_OFFERS.slice(0, 2);
  const secondaryOffers = PROMO_OFFERS.slice(2, 4);

  return (
    <div className="animate-page-in">
      {/* 1. Hero Slideshow + Quick Availability Bar */}
      <HeroSlideshow
        onNavigate={onNavigate}
        onSelectSlideAction={handleSlideAction}
        onQuickSearch={onQuickSearch}
      />

      {/* 2. Fleet Showcase with Interactive Category Filter */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-700">Our Fleet</p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Clean, late-model vehicles ready for every route
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter fleet by vehicle class"
            className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 rounded-lg bg-slate-200/70 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewDetails={(v) => onViewVehicle(v)}
              onReserve={(v) => onReserveVehicle(v.id, v.promoCode)}
            />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-600">
            Showing {filteredVehicles.length} of {VEHICLES.length} vehicle classes · Insurance and 24/7 roadside support included
          </p>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Compare full fleet
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 3. Asymmetric Promotional Offers Spotlight */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-amber-700">Seasonal & Corporate Offers</p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Direct savings on weekly hybrids and airport pickup
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-blue-700 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              View all offers
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Marquee featured offers */}
            {featuredOffers.map((offer, idx) => (
              <article
                key={offer.id}
                className={`group relative overflow-hidden rounded-lg bg-[#0B1220] text-white ${
                  idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                } min-h-[340px] flex flex-col justify-end`}
              >
                {offer.image && (
                  <SafeImage
                    src={offer.image}
                    alt={offer.title}
                    fallbackTitle={offer.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/65 to-[#0B1220]/20"
                />
                <div className="relative z-10 p-6 sm:p-8">
                  <p className="text-xs font-medium text-amber-300">
                    {offer.discountLabel}
                    <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                    {offer.eligibleClasses}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200 max-w-lg">
                    {offer.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onCopyPromo(offer.code)}
                      className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 backdrop-blur-xs px-3.5 py-2 text-xs font-mono font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      {copiedCode === offer.code ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied {offer.code}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {offer.code}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (offer.vehicleId) {
                          onReserveVehicle(offer.vehicleId, offer.code);
                        } else {
                          onNavigate('contact');
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/50 pb-0.5 hover:border-white transition-colors cursor-pointer"
                    >
                      Apply to booking
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Secondary offer rows */}
            {secondaryOffers.map((offer) => (
              <article
                key={offer.id}
                className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-[#F7F8FA] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-medium text-blue-700">
                      {offer.discountLabel}
                      <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                      {offer.validUntil}
                    </p>
                    <button
                      type="button"
                      onClick={() => onCopyPromo(offer.code)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-900 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {copiedCode === offer.code ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-blue-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500" />
                          {offer.code}
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {offer.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/80">
                  <span className="text-xs text-slate-500">{offer.eligibleClasses}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (offer.vehicleId) {
                        onReserveVehicle(offer.vehicleId, offer.code);
                      } else {
                        onNavigate('contact');
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
                  >
                    Use offer
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services & Operational Proof */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-700">How We Serve</p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Built for dependable daily travel and corporate reliability
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every vehicle in our yard completes a multi-point safety inspection, interior sanitization,
                and hybrid battery health check prior to handover.
              </p>
            </div>

            {/* Quantified proof directly adjacent to service claims */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 pt-6 border-t border-slate-200">
              <div>
                <p className="font-display text-3xl font-bold text-slate-950 tabular-nums">120+</p>
                <p className="mt-1 text-xs text-slate-600">Active fleet vehicles across 6 classes</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-slate-950 tabular-nums">20 min</p>
                <p className="mt-1 text-xs text-slate-600">Average counter handover duration</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-slate-950 tabular-nums">24 / 7</p>
                <p className="mt-1 text-xs text-slate-600">Airport desk & roadside dispatch</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-slate-950 tabular-nums">98.4%</p>
                <p className="mt-1 text-xs text-slate-600">On-time scheduled delivery rate</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Explore Services & FAQs
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {SERVICES.map((service) => (
              <div key={service.number} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                <span className="sm:col-span-1 font-mono text-sm font-medium text-slate-400 tabular-nums">
                  {service.number}.
                </span>
                <div className="sm:col-span-11">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      {service.title}
                    </h3>
                    <span className="text-xs font-medium text-blue-700 whitespace-nowrap">
                      {service.deliverable}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials */}
      <section className="bg-white border-t border-slate-200 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-700">Client Feedback</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950">
              Trusted by operations teams and frequent travelers
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="flex flex-col justify-between border-t border-slate-200 pt-6">
                <p className="text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
                <footer className="mt-6">
                  <p className="text-sm font-semibold text-slate-950">{item.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.role}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    {item.organization}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{item.vehicleUsed}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final Conversion Band */}
      <section className="bg-[#0B1220] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to reserve your vehicle?
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Send your dates and preferred car — Toyota Prius, Aqua, Honda Fit, or SUV — and our desk will confirm availability with exact all-inclusive pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-600 cursor-pointer"
            >
              Start Reservation
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="tel:+94112458890"
              className="inline-flex items-center rounded-md border border-white/25 px-5 py-3 text-sm font-medium text-white whitespace-nowrap tabular-nums transition-colors hover:bg-white/10"
            >
              Call +94 11 245 8890
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { PROMO_OFFERS, VEHICLES } from '../data/fleetData';
import { SafeImage } from '../components/SafeImage';

interface OffersPageProps {
  onReserveWithOffer: (vehicleId: string, promoCode: string) => void;
  onCopyPromo: (code: string) => void;
  copiedCode: string | null;
}

export function OffersPage({
  onReserveWithOffer,
  onCopyPromo,
  copiedCode,
}: OffersPageProps) {
  const [calcVehicleId, setCalcVehicleId] = useState(VEHICLES[0].id);
  const [calcDays, setCalcDays] = useState(7);
  const [calcPromoCode, setCalcPromoCode] = useState(PROMO_OFFERS[0].code);

  const selectedVehicle = VEHICLES.find((v) => v.id === calcVehicleId) ?? VEHICLES[0];
  const selectedPromo = PROMO_OFFERS.find((p) => p.code === calcPromoCode) ?? PROMO_OFFERS[0];

  const eligible = calcDays >= selectedPromo.minDays;
  const baseTotal = selectedVehicle.dailyRate * calcDays;
  const savings = eligible ? Math.round((baseTotal * selectedPromo.discountPercent) / 100) : 0;
  const finalTotal = baseTotal - savings;

  return (
    <div className="animate-page-in">
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-amber-700">Promotions & Corporate Rates</p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Current rental offers
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            Copy any active code below or click Apply Offer to pre-fill your reservation inquiry
            with discounted rates on Toyota Prius, Toyota Aqua, Honda Fit, and more.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROMO_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              {offer.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={offer.image}
                    alt={offer.title}
                    fallbackTitle={offer.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-700">
                      {offer.discountLabel}
                    </span>
                    <span className="text-xs text-slate-500">{offer.validUntil}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950">
                    {offer.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {offer.summary}
                  </p>

                  <p className="mt-4 text-xs text-slate-500">
                    Eligible: <span className="text-slate-800 font-medium">{offer.eligibleClasses}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    Minimum {offer.minDays} days
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {offer.terms.map((term) => (
                      <li key={term} className="text-xs text-slate-600 flex items-start gap-2">
                        <span aria-hidden="true" className="text-slate-400">–</span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onCopyPromo(offer.code)}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-mono font-semibold text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-700" />
                        Copied {offer.code}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" />
                        Copy {offer.code}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onReserveWithOffer(offer.vehicleId ?? VEHICLES[0].id, offer.code)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Apply Offer
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive savings estimator */}
        <div className="rounded-lg bg-[#0B1220] text-white p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium text-blue-300">Savings Estimator</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Preview your discounted trip total
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Select a vehicle, duration, and promo code to estimate your savings before booking.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="calc-vehicle" className="block text-xs text-slate-300">
                  Vehicle
                </label>
                <select
                  id="calc-vehicle"
                  value={calcVehicleId}
                  onChange={(e) => setCalcVehicleId(e.target.value)}
                  className="w-full h-11 rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-white focus:border-blue-500 focus:outline-none"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (${v.dailyRate}/day)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-promo" className="block text-xs text-slate-300">
                  Promo Code
                </label>
                <select
                  id="calc-promo"
                  value={calcPromoCode}
                  onChange={(e) => setCalcPromoCode(e.target.value)}
                  className="w-full h-11 rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-white focus:border-blue-500 focus:outline-none"
                >
                  {PROMO_OFFERS.map((p) => (
                    <option key={p.id} value={p.code}>
                      {p.code} ({p.discountPercent}% off · {p.minDays}+ d)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-days" className="block text-xs text-slate-300">
                  Rental Days
                </label>
                <input
                  id="calc-days"
                  type="number"
                  min={1}
                  max={60}
                  value={calcDays}
                  onChange={(e) => setCalcDays(Math.max(1, Math.min(60, Number(e.target.value) || 1)))}
                  className="w-full h-11 rounded-md border border-slate-700 bg-slate-900 px-3 text-sm text-white tabular-nums focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3 pt-4 mt-2 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-6 tabular-nums">
                  <div>
                    <span className="block text-xs text-slate-400">Regular</span>
                    <span className="text-lg font-medium text-slate-300 line-through">${baseTotal}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">Estimated Savings</span>
                    <span className="text-lg font-semibold text-amber-300">
                      {eligible ? `-$${savings}` : `Add ${selectedPromo.minDays - calcDays} more days`}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">Net Estimate</span>
                    <span className="font-display text-3xl font-bold text-white">${finalTotal}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onReserveWithOffer(selectedVehicle.id, selectedPromo.code)}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-blue-600 transition-colors cursor-pointer"
                >
                  Lock This Rate
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PROMO_OFFERS, Vehicle } from '../data/fleetData';
import { SafeImage } from './SafeImage';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  initialPromoCode?: string;
  onClose: () => void;
  onProceedToBooking: (vehicleId: string, promoCode?: string, days?: number) => void;
}

type RateTier = 'daily' | 'weekly' | 'monthly';

export function VehicleDetailModal({
  vehicle,
  initialPromoCode = '',
  onClose,
  onProceedToBooking,
}: VehicleDetailModalProps) {
  const [tier, setTier] = useState<RateTier>('daily');
  const [days, setDays] = useState(3);
  const [promoInput, setPromoInput] = useState(initialPromoCode);

  useEffect(() => {
    if (vehicle) {
      setPromoInput(initialPromoCode || vehicle.promoCode || '');
      setTier('daily');
      setDays(3);
    }
  }, [vehicle, initialPromoCode]);

  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const matchedPromo = PROMO_OFFERS.find(
    (p) => p.code.toUpperCase() === promoInput.trim().toUpperCase()
  );

  const effectiveDays = tier === 'weekly' ? Math.max(days, 7) : tier === 'monthly' ? Math.max(days, 30) : days;
  const baseRatePerDay =
    tier === 'monthly'
      ? Math.round(vehicle.monthlyRate / 30)
      : tier === 'weekly'
      ? Math.round(vehicle.weeklyRate / 7)
      : vehicle.dailyRate;

  const subtotal = baseRatePerDay * effectiveDays;
  const promoEligible = matchedPromo ? effectiveDays >= matchedPromo.minDays : false;
  const discountAmount = promoEligible && matchedPromo ? Math.round((subtotal * matchedPromo.discountPercent) / 100) : 0;
  const total = subtotal - discountAmount;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0B1220]/70 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-slate-200 animate-page-in">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 bg-slate-100">
            <SafeImage
              src={vehicle.image}
              alt={`${vehicle.name} ${vehicle.categoryLabel}`}
              fallbackTitle={vehicle.name}
              className="h-64 w-full object-cover object-center lg:h-full"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {vehicle.categoryLabel}
                <span aria-hidden="true" className="mx-1.5">·</span>
                {vehicle.year} Model
              </p>
              <h2
                id="vehicle-modal-title"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-950"
              >
                {vehicle.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {vehicle.summary}
              </p>

              {/* Specs grid with hairline divider */}
              <div className="mt-5 grid grid-cols-3 gap-x-4 gap-y-3 py-4 border-y border-slate-200 text-sm">
                <div>
                  <span className="block text-xs text-slate-500">Transmission</span>
                  <span className="font-medium text-slate-950">{vehicle.transmission}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Seats / Doors</span>
                  <span className="font-medium text-slate-950 tabular-nums">{vehicle.seats} / {vehicle.doors}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Economy</span>
                  <span className="font-medium text-slate-950 tabular-nums">{vehicle.economyKmL} km/L</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Fuel</span>
                  <span className="font-medium text-slate-950">{vehicle.fuelType}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Luggage</span>
                  <span className="font-medium text-slate-950 tabular-nums">{vehicle.luggage} bags</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Climate</span>
                  <span className="font-medium text-slate-950">{vehicle.ac}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick estimator */}
            <div className="pt-5 border-t border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex rounded-md bg-slate-100 p-1">
                  {(['daily', 'weekly', 'monthly'] as RateTier[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTier(t);
                        if (t === 'daily') setDays(3);
                        if (t === 'weekly') setDays(7);
                        if (t === 'monthly') setDays(30);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium capitalize rounded transition-colors cursor-pointer ${
                        tier === t
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <label htmlFor="modal-days">Days</label>
                  <input
                    id="modal-days"
                    type="number"
                    min={1}
                    max={90}
                    value={effectiveDays}
                    onChange={(e) => setDays(Math.max(1, Math.min(90, Number(e.target.value) || 1)))}
                    className="w-16 h-8 rounded border border-slate-300 px-2 text-center text-sm font-medium text-slate-950 tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder="Promo code (e.g. PRIUS15)"
                  aria-label="Promotional code"
                  className="flex-1 h-9 rounded-md border border-slate-300 px-3 text-xs font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                {matchedPromo && (
                  <span
                    className={`text-xs font-medium whitespace-nowrap ${
                      promoEligible ? 'text-blue-700' : 'text-amber-700'
                    }`}
                  >
                    {promoEligible
                      ? `-${matchedPromo.discountPercent}% applied`
                      : `Min ${matchedPromo.minDays} days`}
                  </span>
                )}
              </div>

              <div className="flex items-end justify-between gap-4 pt-1">
                <div>
                  <span className="block text-xs text-slate-500">
                    Estimated total ({effectiveDays} {effectiveDays === 1 ? 'day' : 'days'})
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-slate-950 tabular-nums">
                      ${total}
                    </span>
                    {discountAmount > 0 && (
                      <span className="text-sm text-slate-400 line-through tabular-nums">
                        ${subtotal}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onProceedToBooking(
                      vehicle.id,
                      promoEligible && matchedPromo ? matchedPromo.code : undefined,
                      effectiveDays
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-800 cursor-pointer"
                >
                  Book This Car
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

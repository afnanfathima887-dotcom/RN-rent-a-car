import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { LOCATIONS, PROMO_OFFERS, VEHICLES } from '../data/fleetData';

interface ContactPageProps {
  initialVehicleId?: string;
  initialPromoCode?: string;
  initialSearch?: { location: string; pickupDate: string; returnDate: string } | null;
}

function dateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function computeDays(start: string, end: string): number {
  if (!start || !end) return 1;
  const diff = (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24);
  return Math.max(1, Math.round(diff));
}

export function ContactPage({
  initialVehicleId,
  initialPromoCode,
  initialSearch,
}: ContactPageProps) {
  const [vehicleId, setVehicleId] = useState(initialVehicleId || VEHICLES[0].id);
  const [locationId, setLocationId] = useState(initialSearch?.location || LOCATIONS[0].id);
  const [pickupDate, setPickupDate] = useState(initialSearch?.pickupDate || dateOffset(1));
  const [returnDate, setReturnDate] = useState(initialSearch?.returnDate || dateOffset(4));
  const [promoCode, setPromoCode] = useState(initialPromoCode || '');
  const [serviceType, setServiceType] = useState<'self-drive' | 'chauffeur'>('self-drive');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialVehicleId) setVehicleId(initialVehicleId);
  }, [initialVehicleId]);

  useEffect(() => {
    if (initialPromoCode !== undefined) setPromoCode(initialPromoCode);
  }, [initialPromoCode]);

  useEffect(() => {
    if (initialSearch) {
      setLocationId(initialSearch.location);
      setPickupDate(initialSearch.pickupDate);
      setReturnDate(initialSearch.returnDate);
    }
  }, [initialSearch]);

  const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];
  const days = computeDays(pickupDate, returnDate);
  const chauffeurFee = serviceType === 'chauffeur' ? 28 * days : 0;
  const baseTotal = vehicle.dailyRate * days;
  const matchedPromo = PROMO_OFFERS.find(
    (p) => p.code.toUpperCase() === promoCode.trim().toUpperCase()
  );
  const promoEligible = matchedPromo ? days >= matchedPromo.minDays : false;
  const discount = promoEligible && matchedPromo ? Math.round((baseTotal * matchedPromo.discountPercent) / 100) : 0;
  const estimatedTotal = baseTotal + chauffeurFee - discount;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.trim().length < 7) next.phone = 'Please enter a reachable phone number.';
    if (!pickupDate || !returnDate || returnDate <= pickupDate) {
      next.dates = 'Return date must be after the pick-up date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const ref = `RN-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationRef(ref);
  };

  return (
    <div className="animate-page-in">
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-blue-700">Reserve & Contact</p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Request your vehicle reservation
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            No upfront payment required on inquiry. Our reservations desk confirms vehicle
            allocation and final pickup details within 30 minutes during operating hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7">
            {confirmationRef ? (
              <div className="rounded-lg border border-slate-200 bg-white p-8 sm:p-10 space-y-5">
                <div className="flex items-center gap-3 text-blue-700">
                  <CheckCircle2 className="h-7 w-7 shrink-0" />
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Reservation request received
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  Thank you, <span className="font-semibold text-slate-950">{fullName}</span>. Our team has
                  logged your inquiry for a <span className="font-semibold text-slate-950">{vehicle.name}</span> from{' '}
                  <span className="tabular-nums font-medium">{pickupDate}</span> to{' '}
                  <span className="tabular-nums font-medium">{returnDate}</span>.
                </p>

                <div className="rounded-md bg-slate-50 border border-slate-200 p-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">Reference Number</span>
                    <span className="font-mono font-semibold text-slate-950">{confirmationRef}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Estimated Total</span>
                    <span className="font-display text-lg font-bold text-slate-950 tabular-nums">
                      ${estimatedTotal}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500">
                  A confirmation summary would be sent to {email}. For urgent same-day dispatch, call +94 11 245 8890.
                </p>

                <button
                  type="button"
                  onClick={() => setConfirmationRef(null)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="res-vehicle" className="block text-xs font-medium text-slate-700">
                      Preferred Vehicle
                    </label>
                    <select
                      id="res-vehicle"
                      value={vehicleId}
                      onChange={(e) => setVehicleId(e.target.value)}
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    >
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} — ${v.dailyRate}/day
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="res-location" className="block text-xs font-medium text-slate-700">
                      Pickup Hub
                    </label>
                    <select
                      id="res-location"
                      value={locationId}
                      onChange={(e) => setLocationId(e.target.value)}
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
                    <label htmlFor="res-pickup" className="block text-xs font-medium text-slate-700">
                      Pick-up Date
                    </label>
                    <input
                      id="res-pickup"
                      type="date"
                      value={pickupDate}
                      min={dateOffset(0)}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="res-return" className="block text-xs font-medium text-slate-700">
                      Return Date
                    </label>
                    <input
                      id="res-return"
                      type="date"
                      value={returnDate}
                      min={pickupDate || dateOffset(1)}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>
                {errors.dates && <p className="text-xs font-medium text-red-700 -mt-3">{errors.dates}</p>}

                {/* Service mode & promo */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <span className="block text-xs font-medium text-slate-700">Rental Mode</span>
                    <div className="grid grid-cols-2 gap-1 rounded-md bg-slate-100 p-1">
                      <button
                        type="button"
                        onClick={() => setServiceType('self-drive')}
                        className={`h-9 rounded text-xs font-medium transition-colors cursor-pointer ${
                          serviceType === 'self-drive'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Self-Drive
                      </button>
                      <button
                        type="button"
                        onClick={() => setServiceType('chauffeur')}
                        className={`h-9 rounded text-xs font-medium transition-colors cursor-pointer ${
                          serviceType === 'chauffeur'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        With Chauffeur
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="res-promo" className="block text-xs font-medium text-slate-700">
                      Promotional Code (Optional)
                    </label>
                    <input
                      id="res-promo"
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="PRIUS15, WEEKEND20..."
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm font-mono text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                    {promoCode.trim() && (
                      <p className={`text-xs ${promoEligible ? 'text-blue-700' : 'text-amber-700'}`}>
                        {matchedPromo
                          ? promoEligible
                            ? `${matchedPromo.discountPercent}% discount applied.`
                            : `${matchedPromo.code} requires at least ${matchedPromo.minDays} rental days.`
                          : 'Code not recognized. Try PRIUS15, AQUAAIR, WEEKEND20, or CORP18.'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Driver contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label htmlFor="res-name" className="block text-xs font-medium text-slate-700">
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ayesha Fernando"
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                    {errors.fullName && <p className="text-xs font-medium text-red-700">{errors.fullName}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="res-email" className="block text-xs font-medium text-slate-700">
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                    {errors.email && <p className="text-xs font-medium text-red-700">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="res-phone" className="block text-xs font-medium text-slate-700">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="w-full h-11 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
                    />
                    {errors.phone && <p className="text-xs font-medium text-red-700">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label htmlFor="res-notes" className="block text-xs font-medium text-slate-700">
                      Flight Number or Special Requests (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Child seat, airport arrival flight number, corporate billing address..."
                      className="w-full rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-md bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Confirm Reservation Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Summary & Locations Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-950">Estimated Summary</h2>

              <div className="flex items-baseline justify-between text-sm">
                <span className="text-slate-600">
                  {vehicle.name} × {days} {days === 1 ? 'day' : 'days'}
                </span>
                <span className="font-medium text-slate-950 tabular-nums">${baseTotal}</span>
              </div>

              {chauffeurFee > 0 && (
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-slate-600">Chauffeur service</span>
                  <span className="font-medium text-slate-950 tabular-nums">${chauffeurFee}</span>
                </div>
              )}

              {discount > 0 && matchedPromo && (
                <div className="flex items-baseline justify-between text-sm text-blue-700">
                  <span>Promo {matchedPromo.code} (-{matchedPromo.discountPercent}%)</span>
                  <span className="font-medium tabular-nums">-${discount}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-slate-950">Estimated Total</span>
                <span className="font-display text-3xl font-bold text-slate-950 tabular-nums">
                  ${estimatedTotal}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Includes standard comprehensive insurance and 24/7 roadside assistance.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-950">Our Pickup Hubs</h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {LOCATIONS.map((loc) => (
                  <div key={loc.id} className="py-4 space-y-1">
                    <h3 className="text-sm font-semibold text-slate-950">{loc.name}</h3>
                    <p className="text-xs text-slate-600 flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      {loc.address}
                    </p>
                    <p className="text-xs text-slate-600 flex items-center gap-2 tabular-nums">
                      <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      {loc.phone}
                    </p>
                    <p className="text-xs text-slate-600 flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      {loc.hours}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-600 flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                Direct email: <a href="mailto:bookings@rnrentacar.com" className="text-blue-700 font-medium hover:underline">bookings@rnrentacar.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Vehicle, VehicleCategory, VEHICLES } from '../data/fleetData';
import { VehicleCard } from '../components/VehicleCard';

interface FleetPageProps {
  onViewVehicle: (vehicle: Vehicle) => void;
  onReserveVehicle: (vehicleId: string, promoCode?: string) => void;
  searchCriteria?: { location: string; pickupDate: string; returnDate: string } | null;
}

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'economy';

const CATEGORY_TABS: { id: VehicleCategory; label: string }[] = [
  { id: 'all', label: 'All Classes' },
  { id: 'hybrid-hatch', label: 'Hybrid Hatchbacks' },
  { id: 'sedan', label: 'Sedans' },
  { id: 'suv', label: 'SUVs' },
  { id: 'city', label: 'Compact City' },
];

export function FleetPage({ onViewVehicle, onReserveVehicle, searchCriteria }: FleetPageProps) {
  const [category, setCategory] = useState<VehicleCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = VEHICLES.filter((v) => {
      const matchCat = category === 'all' || v.category === category;
      const matchQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.categoryLabel.toLowerCase().includes(q) ||
        v.fuelType.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.dailyRate - b.dailyRate);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.dailyRate - a.dailyRate);
    if (sortBy === 'economy') return [...list].sort((a, b) => b.economyKmL - a.economyKmL);
    return list;
  }, [category, query, sortBy]);

  return (
    <div className="animate-page-in">
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-blue-700">RN Rent A Car Fleet</p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950">
            Browse available vehicles
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 leading-relaxed">
            Every vehicle comes with comprehensive insurance, automatic or CVT hybrid transmission,
            and flexible daily, weekly, or monthly rates.
          </p>

          {searchCriteria && (
            <p className="mt-5 text-sm text-slate-700 border-t border-slate-200 pt-4 tabular-nums">
              Checking availability from <span className="font-semibold text-slate-950">{searchCriteria.pickupDate}</span> to{' '}
              <span className="font-semibold text-slate-950">{searchCriteria.returnDate}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              All 6 vehicle classes currently open for reservation.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Controls bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter vehicles by class"
            className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Prius, Aqua, Fit..."
                aria-label="Search vehicles"
                className="w-full sm:w-56 h-10 rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort vehicles"
              className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Rate: Low to High</option>
              <option value="price-desc">Rate: High to Low</option>
              <option value="economy">Fuel Economy: Best First</option>
            </select>
          </div>
        </div>

        {/* Vehicle grid or empty state */}
        {results.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={onViewVehicle}
                onReserve={(v) => onReserveVehicle(v.id, v.promoCode)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-slate-200 bg-white p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-slate-950">No vehicles match your filter</h2>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search term or selecting All Classes.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-5 rounded-md bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Transparent Rate Matrix */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            At-a-glance rate table
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Base self-drive rates in USD including comprehensive insurance coverage.
          </p>

          <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3.5">Vehicle</th>
                  <th className="px-5 py-3.5">Class</th>
                  <th className="px-5 py-3.5 text-right">Daily</th>
                  <th className="px-5 py-3.5 text-right">Weekly</th>
                  <th className="px-5 py-3.5 text-right">Monthly</th>
                  <th className="px-5 py-3.5 text-right">Economy</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {VEHICLES.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-4 font-semibold text-slate-950 whitespace-nowrap">{v.name}</td>
                    <td className="px-5 py-4 text-slate-600 whitespace-nowrap">{v.categoryLabel}</td>
                    <td className="px-5 py-4 text-right font-medium text-slate-950">${v.dailyRate}</td>
                    <td className="px-5 py-4 text-right text-slate-700">${v.weeklyRate}</td>
                    <td className="px-5 py-4 text-right text-slate-700">${v.monthlyRate}</td>
                    <td className="px-5 py-4 text-right text-slate-600">{v.economyKmL} km/L</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onReserveVehicle(v.id, v.promoCode)}
                        className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
                      >
                        Reserve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

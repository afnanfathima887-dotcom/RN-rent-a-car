import { ArrowRight } from 'lucide-react';
import { Vehicle } from '../data/fleetData';
import { SafeImage } from './SafeImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
  onReserve: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onViewDetails, onReserve }: VehicleCardProps) {
  return (
    <article className="group flex flex-col bg-white rounded-lg border border-slate-200/90 overflow-hidden transition-all duration-200 hover:border-slate-300">
      <button
        type="button"
        onClick={() => onViewDetails(vehicle)}
        aria-label={`View details for ${vehicle.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer"
      >
        <SafeImage
          src={vehicle.image}
          alt={`${vehicle.name} ${vehicle.categoryLabel}`}
          fallbackTitle={vehicle.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium text-slate-500">
            {vehicle.categoryLabel}
          </p>
          {vehicle.promoCode && (
            <span className="text-xs font-medium text-amber-700 font-mono">
              {vehicle.promoCode}
            </span>
          )}
        </div>

        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-slate-950">
          {vehicle.name}
        </h3>

        <p className="mt-2 text-xs text-slate-600 tabular-nums">
          {vehicle.fuelType}
          <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
          {vehicle.transmission}
          <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
          {vehicle.seats} seats
          <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
          {vehicle.economyKmL} km/L
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2 flex-1">
          {vehicle.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="font-display text-2xl font-bold text-slate-950 tabular-nums">
              ${vehicle.dailyRate}
            </span>
            <span className="text-xs text-slate-500 ml-1">/ day</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onReserve(vehicle)}
              className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-800 cursor-pointer"
            >
              Reserve
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

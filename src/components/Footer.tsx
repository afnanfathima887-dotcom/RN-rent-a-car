import { Mail, MapPin, Phone } from 'lucide-react';
import { PageRoute } from '../data/fleetData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, 'home')}
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              RN Rent A Car
            </a>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Reliable hybrid, sedan, and SUV rentals engineered for business travel,
              airport arrivals, and family journeys with transparent pricing and 24/7 dispatch support.
            </p>
            <p className="text-xs text-slate-500">
              Toyota Prius · Toyota Aqua · Honda Fit · Corolla Axio · Nissan X-Trail · Wagon R
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" onClick={(e) => handleLink(e, 'home')} className="text-slate-400 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#fleet" onClick={(e) => handleLink(e, 'fleet')} className="text-slate-400 hover:text-white transition-colors">
                  Our Fleet
                </a>
              </li>
              <li>
                <a href="#offers" onClick={(e) => handleLink(e, 'offers')} className="text-slate-400 hover:text-white transition-colors">
                  Promotional Offers
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLink(e, 'services')} className="text-slate-400 hover:text-white transition-colors">
                  Services & FAQ
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLink(e, 'contact')} className="text-slate-400 hover:text-white transition-colors">
                  Reserve & Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Pickup Locations</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                <span>148 Galle Corporate Avenue, Central District</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                <span>International Airport Terminal, Arrivals Bay B-12</span>
              </li>
              <li className="text-xs text-slate-500 pl-6">
                Airport handover operates 24 hours daily
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Reservations Desk</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-slate-500 shrink-0" />
                <a href="tel:+94112458890" className="hover:text-white transition-colors tabular-nums">
                  +94 11 245 8890
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-slate-500 shrink-0" />
                <a href="mailto:bookings@rnrentacar.com" className="hover:text-white transition-colors">
                  bookings@rnrentacar.com
                </a>
              </li>
              <li className="text-xs text-slate-500 pt-1">
                City Desk: Daily 07:00 – 22:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RN Rent A Car. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Rental Terms</span>
            <span aria-hidden="true">·</span>
            <span>Insurance Coverage</span>
            <span aria-hidden="true">·</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

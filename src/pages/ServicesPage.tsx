import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { FAQS, PageRoute, SERVICES } from '../data/fleetData';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const STANDARDS = [
  {
    title: 'Multi-Point Inspection',
    detail: 'Brakes, tires, hybrid battery balance, AC cooling, and fluid levels verified before every dispatch.',
  },
  {
    title: 'Comprehensive Coverage',
    detail: 'Standard collision and third-party insurance included transparently in every quoted rental rate.',
  },
  {
    title: 'Replacement Guarantee',
    detail: 'In the rare event of a mechanical issue, a comparable vehicle is dispatched immediately with no downtime.',
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="animate-page-in">
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-sm font-medium text-blue-700">Services & Standards</p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 max-w-3xl">
            Enterprise-grade rental operations built for peace of mind
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600 leading-relaxed">
            Whether you need a fuel-efficient Toyota Aqua for city errands, a Toyota Prius for a business
            week, or a dedicated fleet for a regional team, RN Rent A Car delivers on time.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="py-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
            >
              <div className="lg:col-span-1 font-mono text-base font-medium text-slate-400 tabular-nums">
                {service.number}.
              </div>
              <div className="lg:col-span-5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                  {service.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-blue-700">
                  {service.deliverable}
                </p>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
                <ul className="space-y-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <Check className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Fleet Standards */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STANDARDS.map((item) => (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm font-medium text-blue-700">Frequently Asked</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              Rental policy answers
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Need custom corporate terms or extended monthly invoicing? Reach our reservations desk directly.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Contact our desk
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-slate-950">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

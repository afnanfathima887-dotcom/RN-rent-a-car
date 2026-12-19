export type PageRoute = 'home' | 'fleet' | 'offers' | 'services' | 'contact';

export type VehicleCategory = 'all' | 'hybrid-hatch' | 'sedan' | 'suv' | 'city';

export interface Vehicle {
  id: string;
  name: string;
  year: number;
  category: Exclude<VehicleCategory, 'all'>;
  categoryLabel: string;
  image: string;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  fuelType: string;
  transmission: 'Automatic' | 'CVT Hybrid';
  seats: number;
  luggage: number;
  economyKmL: number;
  doors: number;
  ac: string;
  summary: string;
  highlights: string[];
  popular?: boolean;
  promoCode?: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  offerLine: string;
  image: string;
  imageAlt: string;
  primaryCtaLabel: string;
  primaryAction: { type: 'vehicle'; vehicleId: string; promoCode?: string } | { type: 'route'; route: PageRoute; promoCode?: string };
  secondaryCtaLabel: string;
  secondaryRoute: PageRoute;
  promoCode?: string;
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  discountPercent: number;
  discountLabel: string;
  summary: string;
  validUntil: string;
  eligibleClasses: string;
  minDays: number;
  image?: string;
  vehicleId?: string;
  featured?: boolean;
  terms: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  vehicleUsed: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PickupLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  note: string;
}

export const IMAGES = {
  prius: '/src/assets/images/hero_prius_coastal_1797650617647.jpg',
  aqua: '/src/assets/images/hero_aqua_urban_1797650618337.jpg',
  fit: '/src/assets/images/hero_fit_weekend_1797650619291.jpg',
  corolla: '/src/assets/images/fleet_corolla_sedan_1797650617385.jpg',
  xtrail: '/src/assets/images/fleet_xtrail_suv_1797650620614.jpg',
  wagonr: '/src/assets/images/fleet_wagonr_city_1797650620552.jpg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-prius',
    kicker: 'Flagship Hybrid Fleet · Seasonal Offer',
    title: 'Drive the Toyota Prius with 15% off weekly bookings',
    subtitle: 'Quiet hybrid efficiency, generous rear legroom, and full roadside coverage for long-distance business or coastal travel.',
    offerLine: 'Code PRIUS15 · Valid on 7+ day rentals · Unlimited standard mileage',
    image: IMAGES.prius,
    imageAlt: 'Pearl-white Toyota Prius hybrid sedan driving along a scenic coastal highway at golden hour',
    primaryCtaLabel: 'Reserve Prius',
    primaryAction: { type: 'vehicle', vehicleId: 'toyota-prius', promoCode: 'PRIUS15' },
    secondaryCtaLabel: 'Explore full fleet',
    secondaryRoute: 'fleet',
    promoCode: 'PRIUS15',
  },
  {
    id: 'slide-aqua',
    kicker: 'Airport & Business Mobility · City Hybrid',
    title: 'Toyota Aqua delivered directly to your terminal',
    subtitle: 'Compact, fuel-thrifty, and easy to park in dense city centers. Enjoy complimentary airport meet-and-greet pickup with zero hidden fees.',
    offerLine: 'Code AQUAAIR · 10% off airport transfers · 24/7 handover desk',
    image: IMAGES.aqua,
    imageAlt: 'Metallic silver-blue Toyota Aqua compact hybrid parked outside a modern glass corporate plaza at twilight',
    primaryCtaLabel: 'Reserve Aqua',
    primaryAction: { type: 'vehicle', vehicleId: 'toyota-aqua', promoCode: 'AQUAAIR' },
    secondaryCtaLabel: 'View all offers',
    secondaryRoute: 'offers',
    promoCode: 'AQUAAIR',
  },
  {
    id: 'slide-fit',
    kicker: 'Weekend Escape Special · Versatile Hatchback',
    title: 'Pack more into the weekend with the Honda Fit',
    subtitle: 'Flexible Magic Seat cargo layout, crisp highway visibility, and responsive CVT handling built for scenic getaways.',
    offerLine: 'Code WEEKEND20 · Save 20% on Friday to Monday bookings',
    image: IMAGES.fit,
    imageAlt: 'Cobalt-blue Honda Fit hatchback parked at a sunlit mountain overlook road',
    primaryCtaLabel: 'Reserve Honda Fit',
    primaryAction: { type: 'vehicle', vehicleId: 'honda-fit', promoCode: 'WEEKEND20' },
    secondaryCtaLabel: 'Check weekend deals',
    secondaryRoute: 'offers',
    promoCode: 'WEEKEND20',
  },
  {
    id: 'slide-xtrail',
    kicker: 'Enterprise & Family SUVs · Monthly Programs',
    title: 'Flexible corporate leases across sedans and SUVs',
    subtitle: 'Equip visiting executives, project teams, or large family trips with the Nissan X-Trail and Toyota Corolla Axio under one consolidated invoice.',
    offerLine: 'Code CORP18 · 18% off monthly fleet and SUV agreements',
    image: IMAGES.xtrail,
    imageAlt: 'Obsidian-black Nissan X-Trail family SUV parked on a pale stone architectural driveway',
    primaryCtaLabel: 'Request SUV or Fleet',
    primaryAction: { type: 'vehicle', vehicleId: 'nissan-xtrail', promoCode: 'CORP18' },
    secondaryCtaLabel: 'Corporate services',
    secondaryRoute: 'services',
    promoCode: 'CORP18',
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'toyota-prius',
    name: 'Toyota Prius',
    year: 2024,
    category: 'sedan',
    categoryLabel: 'Executive Hybrid',
    image: IMAGES.prius,
    dailyRate: 58,
    weeklyRate: 345,
    monthlyRate: 1290,
    fuelType: 'Hybrid',
    transmission: 'CVT Hybrid',
    seats: 5,
    luggage: 3,
    economyKmL: 26,
    doors: 4,
    ac: 'Dual-Zone Climate',
    summary: 'Our flagship hybrid sedan combining exceptional long-range fuel economy with a quiet cabin, adaptive cruise control, and crisp highway poise.',
    highlights: [
      'Apple CarPlay & Android Auto',
      'Adaptive Cruise Control & Lane Assist',
      'Reverse Camera with Parking Sensors',
      'Comprehensive Insurance Included',
    ],
    popular: true,
    promoCode: 'PRIUS15',
  },
  {
    id: 'toyota-aqua',
    name: 'Toyota Aqua',
    year: 2024,
    category: 'hybrid-hatch',
    categoryLabel: 'Hybrid Hatchback',
    image: IMAGES.aqua,
    dailyRate: 42,
    weeklyRate: 255,
    monthlyRate: 960,
    fuelType: 'Hybrid',
    transmission: 'CVT Hybrid',
    seats: 5,
    luggage: 2,
    economyKmL: 29,
    doors: 5,
    ac: 'Automatic Climate',
    summary: 'Engineered for effortless urban commuting and low fuel spend. Compact exterior dimensions paired with a remarkably roomy five-door cabin.',
    highlights: [
      'Class-Leading 29 km/L Fuel Economy',
      'Keyless Entry & Push-Button Start',
      'Rearview Camera & Bluetooth Audio',
      'Free Airport Meet & Greet Option',
    ],
    popular: true,
    promoCode: 'AQUAAIR',
  },
  {
    id: 'honda-fit',
    name: 'Honda Fit',
    year: 2024,
    category: 'hybrid-hatch',
    categoryLabel: 'Hybrid Hatchback',
    image: IMAGES.fit,
    dailyRate: 44,
    weeklyRate: 265,
    monthlyRate: 990,
    fuelType: 'Hybrid',
    transmission: 'CVT Hybrid',
    seats: 5,
    luggage: 3,
    economyKmL: 24,
    doors: 5,
    ac: 'Automatic Climate',
    summary: 'Known for its clever fold-flat Magic Seats and bright panoramic windshield, the Honda Fit adapts cleanly from weekday meetings to weekend gear.',
    highlights: [
      'Fold-Flat Magic Seat Cargo System',
      'LED Headlights & Brake Hold',
      'Touchscreen Display with Navigation',
      '24/7 Roadside Assistance Included',
    ],
    popular: true,
    promoCode: 'WEEKEND20',
  },
  {
    id: 'toyota-corolla-axio',
    name: 'Toyota Corolla Axio',
    year: 2023,
    category: 'sedan',
    categoryLabel: 'Business Sedan',
    image: IMAGES.corolla,
    dailyRate: 49,
    weeklyRate: 295,
    monthlyRate: 1120,
    fuelType: 'Hybrid',
    transmission: 'CVT Hybrid',
    seats: 5,
    luggage: 3,
    economyKmL: 25,
    doors: 4,
    ac: 'Automatic Climate',
    summary: 'Dependable corporate sedan with a dedicated enclosed trunk, understated executive styling, and proven reliability for daily client travel.',
    highlights: [
      'Separate Spacious Trunk Compartment',
      'Low Cabin Noise at Highway Speeds',
      'USB Fast-Charge Ports Front & Rear',
      'Ideal for Self-Drive or Chauffeur',
    ],
  },
  {
    id: 'nissan-xtrail',
    name: 'Nissan X-Trail',
    year: 2024,
    category: 'suv',
    categoryLabel: 'Family & Executive SUV',
    image: IMAGES.xtrail,
    dailyRate: 82,
    weeklyRate: 495,
    monthlyRate: 1850,
    fuelType: 'Hybrid e-POWER',
    transmission: 'Automatic',
    seats: 7,
    luggage: 4,
    economyKmL: 18,
    doors: 5,
    ac: 'Tri-Zone Climate',
    summary: 'Commanding ground clearance, optional seven-seat versatility, and smooth hybrid torque for hill-country routes, group travel, or executive delegations.',
    highlights: [
      '360-Degree Around-View Monitor',
      'Available 7-Seat Cabin Configuration',
      'High-Clearance Suspension',
      'Complimentary Child Seat on Request',
    ],
    promoCode: 'CORP18',
  },
  {
    id: 'suzuki-wagon-r',
    name: 'Suzuki Wagon R',
    year: 2023,
    category: 'city',
    categoryLabel: 'Compact City',
    image: IMAGES.wagonr,
    dailyRate: 34,
    weeklyRate: 205,
    monthlyRate: 780,
    fuelType: 'Mild Hybrid',
    transmission: 'Automatic',
    seats: 4,
    luggage: 2,
    economyKmL: 23,
    doors: 5,
    ac: 'Digital Climate',
    summary: 'Budget-friendly tall-roof city runabout offering surprisingly upright headroom, effortless tight-street maneuvering, and minimal operating costs.',
    highlights: [
      'Easiest Parking Footprint in Class',
      'Tall-Roof Cabin & Wide Door Opening',
      'Idle Stop-Start Fuel Savings',
      'Instant Same-Day Dispatch',
    ],
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'offer-prius-weekly',
    code: 'PRIUS15',
    title: '15% Off Weekly Prius Rentals',
    discountPercent: 15,
    discountLabel: 'Save 15%',
    summary: 'Reserve a Toyota Prius for 7 days or longer and save 15% on the total base rate with unlimited standard mileage.',
    validUntil: 'Valid through March 31, 2027',
    eligibleClasses: 'Toyota Prius',
    minDays: 7,
    image: IMAGES.prius,
    vehicleId: 'toyota-prius',
    featured: true,
    terms: [
      'Minimum rental duration of 7 consecutive days.',
      'Includes comprehensive collision damage waiver.',
      'Cannot be combined with corporate invoice discounts.',
    ],
  },
  {
    id: 'offer-weekend-fit',
    code: 'WEEKEND20',
    title: 'Weekend Escape — 20% Off Hatchbacks',
    discountPercent: 20,
    discountLabel: 'Save 20%',
    summary: 'Collect on Friday morning and return Monday afternoon on Honda Fit or Suzuki Wagon R bookings with zero surcharge.',
    validUntil: 'Valid every weekend in 2027',
    eligibleClasses: 'Honda Fit · Suzuki Wagon R',
    minDays: 3,
    image: IMAGES.fit,
    vehicleId: 'honda-fit',
    featured: true,
    terms: [
      'Pick-up between Friday 08:00 and Saturday 12:00.',
      'Applies to base daily rate for 3-day weekend periods.',
      'Subject to vehicle availability at selected hub.',
    ],
  },
  {
    id: 'offer-aqua-airport',
    code: 'AQUAAIR',
    title: 'Zero-Fee Airport Delivery on Toyota Aqua',
    discountPercent: 10,
    discountLabel: 'Save 10% + Free Drop-off',
    summary: 'Skip the counter queue. Our driver meets your arrival gate with your sanitized Toyota Aqua ready for immediate departure.',
    validUntil: 'Ongoing seasonal promotion',
    eligibleClasses: 'Toyota Aqua · Toyota Corolla Axio',
    minDays: 2,
    image: IMAGES.aqua,
    vehicleId: 'toyota-aqua',
    featured: false,
    terms: [
      'Provide flight number at least 6 hours prior to arrival.',
      'Covers waiting time up to 90 minutes for delayed flights.',
      'Applies to International Airport Terminal pickup desk.',
    ],
  },
  {
    id: 'offer-corporate-monthly',
    code: 'CORP18',
    title: 'Corporate Monthly Fleet Program',
    discountPercent: 18,
    discountLabel: 'Save 18%',
    summary: 'Dedicated account billing, scheduled replacement vehicles, and priority maintenance support for 30+ day corporate contracts.',
    validUntil: 'Open to registered businesses',
    eligibleClasses: 'All Fleet Classes including Nissan X-Trail',
    minDays: 30,
    image: IMAGES.xtrail,
    vehicleId: 'nissan-xtrail',
    featured: false,
    terms: [
      'Monthly consolidated invoicing available after verification.',
      'Scheduled servicing completed with zero downtime via swap car.',
      'Custom driver authorization for multiple team members.',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Self-Drive Daily & Weekly Rentals',
    summary: 'Collect clean, thoroughly inspected hybrid vehicles from any hub with transparent daily pricing, zero hidden paperwork, and instant digital agreements.',
    deliverable: 'Ready within 20 minutes of arrival',
    highlights: ['Toyota Prius, Aqua, Honda Fit & more', 'Flexible extension by phone or message', 'Full-to-full fair fuel policy'],
  },
  {
    number: '02',
    title: 'Airport Meet & Greet Transfers',
    summary: 'Flight-tracked pickup and drop-off right outside the arrivals terminal. Our representative handles luggage assistance and quick roadside handover.',
    deliverable: '24/7 dispatch coverage',
    highlights: ['Flight delay monitoring included', 'Zero waiting charge up to 90 minutes', 'Late-night and early-morning slots'],
  },
  {
    number: '03',
    title: 'Corporate & Project Fleet Leasing',
    summary: 'Scalable monthly vehicle pools for visiting consultants, engineering teams, and diplomatic missions with consolidated billing and dedicated fleet support.',
    deliverable: 'Custom monthly rate schedules',
    highlights: ['Dedicated account coordinator', 'Replacement vehicle within 2 hours', 'Multi-driver insurance endorsements'],
  },
  {
    number: '04',
    title: 'Executive Chauffeur Service',
    summary: 'Uniformed, English-speaking professional drivers paired with late-model Toyota Prius, Corolla Axio, or Nissan X-Trail vehicles for stress-free itineraries.',
    deliverable: 'Half-day, full-day & multi-city',
    highlights: ['Route-planned executive schedules', 'Complimentary bottled water & Wi-Fi', 'Discreet, punctual corporate conduct'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'We switched our visiting project consultants to RN Rent A Car last quarter. Every Toyota Prius arrived spotless, fuel spend dropped by roughly 35%, and monthly invoicing closed on the exact date promised.',
    name: 'Nadeesha Perera',
    role: 'Operations Manager',
    organization: 'Ceylon Grid Systems',
    vehicleUsed: 'Toyota Prius · Monthly Fleet',
  },
  {
    id: 'test-2',
    quote: 'Our flight landed two hours late at midnight, yet the Toyota Aqua handover took less than ten minutes outside the terminal. Clear pricing with zero surprise add-ons when we returned the keys.',
    name: 'Daniel Takahashi',
    role: 'Regional Product Lead',
    organization: 'Kuroda Logistics',
    vehicleUsed: 'Toyota Aqua · Airport Pickup',
  },
  {
    id: 'test-3',
    quote: 'Booked a Honda Fit for a four-day coastal trip using the weekend code. Fold-flat rear seats easily swallowed all three suitcases and camera gear, and the car handled hill climbs effortlessly.',
    name: 'Farhana Rahman',
    role: 'Creative Director',
    organization: 'Studio Meridian',
    vehicleUsed: 'Honda Fit · Weekend Pass',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What documents are required to rent a vehicle?',
    answer: 'Please present a valid national driving license or international driving permit (IDP), a government-issued ID or passport, and a refundable security deposit card or transfer confirmation at handover.',
  },
  {
    question: 'Are insurance and roadside assistance included in the displayed rate?',
    answer: 'Yes. Every RN Rent A Car daily, weekly, and monthly rate includes standard comprehensive insurance coverage and 24/7 nationwide roadside assistance with replacement-car support.',
  },
  {
    question: 'How do promotional codes like PRIUS15 or WEEKEND20 apply?',
    answer: 'Enter your promo code on the vehicle detail estimator or directly inside the Reservation Inquiry form. Eligible discounts automatically recalculate your estimated subtotal before confirmation.',
  },
  {
    question: 'Can I pick up at the airport and return to the city office?',
    answer: 'Yes, one-way drop-offs between our International Airport Desk, Main City Office, and Business District Hub are available with zero extra fee on rentals of 3 days or longer.',
  },
  {
    question: 'What happens if I need to extend my rental period?',
    answer: 'Contact our dispatch desk at least 12 hours before your scheduled return time. Extensions are billed cleanly at your existing daily or weekly rate tier with no penalty fees.',
  },
];

export const LOCATIONS: PickupLocation[] = [
  {
    id: 'main-city',
    name: 'Main City Office',
    address: '148 Galle Corporate Avenue, Central District',
    phone: '+94 11 245 8890',
    hours: 'Daily · 07:00 – 22:00',
    note: 'Primary inspection yard and express self-drive counter.',
  },
  {
    id: 'airport-desk',
    name: 'International Airport Terminal',
    address: 'Arrivals Concourse, Bay B-12, Meet & Greet',
    phone: '+94 11 226 4410',
    hours: 'Open 24 Hours · Flight-Tracked',
    note: 'Direct curbside handover with zero shuttle transfer required.',
  },
  {
    id: 'business-hub',
    name: 'Business District Station',
    address: '42 Harbor Trade Center, Ground Level P1',
    phone: '+94 11 239 1120',
    hours: 'Mon – Sat · 07:30 – 20:00',
    note: 'Dedicated corporate lease returns and executive chauffeur hub.',
  },
];

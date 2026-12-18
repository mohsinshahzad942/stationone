/**
 * Service and brand catalogue. URLs are the exact legacy URLs from
 * stationoneautos.com so existing rankings are preserved.
 */
export type ServiceGroup =
  | "Diagnostics & Electronics"
  | "Engine & Drivetrain"
  | "Chassis, Brakes & Tyres"
  | "Climate & Power"
  | "Body, Paint & Protection"
  | "Roadside & Recovery"
  | "Ownership";

export type ServiceItem = {
  slug: string;
  name: string;
  short: string; // card label
  group: ServiceGroup;
  blurb: string; // one factual line used on listings (taken from the legacy /services/ page where it existed)
  image: string; // authentic workshop photograph
  related: string[];
  /** true for pages created during the rebuild (no legacy URL). */
  isNew?: boolean;
};

export const serviceGroups: { name: ServiceGroup; line: string }[] = [
  { name: "Diagnostics & Electronics", line: "Fault codes, live data, coding and wiring." },
  { name: "Engine & Drivetrain", line: "Engines, gearboxes, oil and scheduled servicing." },
  { name: "Chassis, Brakes & Tyres", line: "Suspension, braking, tyres and alignment." },
  { name: "Climate & Power", line: "Air conditioning and batteries built for Dubai heat." },
  { name: "Body, Paint & Protection", line: "Bodywork, PPF, wraps, carbon fibre and detailing." },
  { name: "Roadside & Recovery", line: "Towing, jump starts, lockouts and roadside help." },
  { name: "Ownership", line: "Inspections before you buy." },
];

export const services: ServiceItem[] = [
  { slug: "computer-diagnostics-dubai", name: "Computer Diagnostics", short: "Diagnostics", group: "Diagnostics & Electronics", blurb: "Fault-code scanning, live-data analysis and hands-on checks to find the cause before any part is replaced.", image: "/media/ecu-programming-station-one-autos.webp", related: ["car-electrical-repair-dubai", "car-ecu-programming-dubai", "car-engine-repair-dubai"], isNew: true },
  { slug: "car-electrical-repair-dubai", name: "Car Electrical Repair", short: "Electrical", group: "Diagnostics & Electronics", blurb: "Alternators, sensors, wiring faults and electronic modules diagnosed and repaired.", image: "/media/ecu-programming-station-one-autos.webp", related: ["computer-diagnostics-dubai", "car-battery-replacement-dubai", "car-programming-dubai"] },
  { slug: "car-ecu-programming-dubai", name: "ECU Programming", short: "ECU Programming", group: "Diagnostics & Electronics", blurb: "ECU coding, resetting and software updates for engine and transmission control units.", image: "/media/ecu-programming-station-one-autos.webp", related: ["car-programming-dubai", "computer-diagnostics-dubai", "car-electrical-repair-dubai"] },
  { slug: "car-programming-dubai", name: "Car Programming & Key Coding", short: "Programming", group: "Diagnostics & Electronics", blurb: "Module coding, software fault correction and key programming.", image: "/media/ecu-programming-station-one-autos.webp", related: ["car-ecu-programming-dubai", "car-electrical-repair-dubai", "car-lockout-dubai"] },
  { slug: "car-engine-repair-dubai", name: "Car Engine Repair", short: "Engine", group: "Engine & Drivetrain", blurb: "Overheating, misfires, oil leaks and power loss diagnosed first, then repaired, rebuilt or replaced.", image: "/media/chevrolet-corvette-c7-engine-repair-dubai-station-one-auto-1-1.webp", related: ["computer-diagnostics-dubai", "car-oil-change-dubai", "car-transmission-repair-dubai"] },
  { slug: "car-transmission-repair-dubai", name: "Car Transmission Repair", short: "Transmission", group: "Engine & Drivetrain", blurb: "Slipping gears, harsh shifts and transmission faults on automatic and manual gearboxes.", image: "/media/rollsroyce-brands-stationoneautos5.webp", related: ["car-gearbox-repair-dubai", "computer-diagnostics-dubai", "car-engine-repair-dubai"] },
  { slug: "car-gearbox-repair-dubai", name: "Car Gearbox Repair", short: "Gearbox", group: "Engine & Drivetrain", blurb: "Gearbox inspection, repair and overhaul for automatic, manual and dual-clutch units.", image: "/media/rollsroyce-brands-stationoneautos5-1.webp", related: ["car-transmission-repair-dubai", "car-engine-repair-dubai", "car-service-dubai"] },
  { slug: "car-service-dubai", name: "Car Service & Maintenance", short: "Servicing", group: "Engine & Drivetrain", blurb: "Minor and major servicing to manufacturer intervals, with a clear record of every job.", image: "/media/mercedes-gle-53-2020-1.webp", related: ["car-oil-change-dubai", "car-ac-repair-dubai", "car-battery-replacement-dubai"] },
  { slug: "car-oil-change-dubai", name: "Car Oil Change", short: "Oil Change", group: "Engine & Drivetrain", blurb: "Engine oil and filter service using the specification your vehicle requires.", image: "/media/lubricant-oil-and-filter-station-one-autos-dubai.webp", related: ["car-service-dubai", "car-engine-repair-dubai", "car-battery-replacement-dubai"] },
  { slug: "car-suspension-repair-dubai", name: "Car Suspension Repair", short: "Suspension", group: "Chassis, Brakes & Tyres", blurb: "Shocks, struts, air suspension and steering components checked and repaired.", image: "/media/rolls-royce-station-one-autos-1.webp", related: ["wheel-alignment-dubai", "car-brake-repair-dubai", "tyre-repair-dubai"] },
  { slug: "car-brake-repair-dubai", name: "Brake Service & Repair", short: "Brakes", group: "Chassis, Brakes & Tyres", blurb: "Pads, discs, fluid and ABS faults inspected and repaired for safe, consistent stopping.", image: "/media/auto-brake-repair-station-one-autos-dubai-4.webp", related: ["car-suspension-repair-dubai", "tyre-repair-dubai", "wheel-alignment-dubai"] },
  { slug: "tyre-repair-dubai", name: "Tyre Repair", short: "Tyres", group: "Chassis, Brakes & Tyres", blurb: "Puncture repair, pressure checks and tyre replacement at our Al Quoz workshop.", image: "/media/wheels-bentley-station-one-autos-dubai.webp", related: ["wheel-alignment-dubai", "car-brake-repair-dubai", "car-suspension-repair-dubai"] },
  { slug: "wheel-alignment-dubai", name: "Wheel Alignment", short: "Alignment", group: "Chassis, Brakes & Tyres", blurb: "Alignment checks and adjustment to protect tyre life and steering accuracy.", image: "/media/bentley-station-one-autos-2.webp", related: ["tyre-repair-dubai", "car-suspension-repair-dubai", "car-brake-repair-dubai"] },
  { slug: "car-ac-repair-dubai", name: "Car AC Repair", short: "AC Repair", group: "Climate & Power", blurb: "Cooling faults, gas leaks and compressor problems diagnosed and repaired.", image: "/media/mercedes-c200-2019-station-one-autos-3.webp", related: ["car-electrical-repair-dubai", "car-service-dubai", "computer-diagnostics-dubai"] },
  { slug: "car-battery-replacement-dubai", name: "Car Battery Replacement", short: "Battery", group: "Climate & Power", blurb: "Battery testing, correct specification and registration or coding where the car requires it.", image: "/media/bmw-x5-2019-station-one-autos-2.webp", related: ["jump-start-car-dubai", "car-electrical-repair-dubai", "car-programming-dubai"] },
  { slug: "auto-body-shop-dubai", name: "Auto Body Shop", short: "Body Shop", group: "Body, Paint & Protection", blurb: "Accident, dent and panel repair with paintwork matched to the original finish.", image: "/media/rolls-royce-ghost-2019-body-works-station-one-autos-dubai.webp", related: ["paint-protection-film-dubai", "car-detailing-dubai", "car-wrapping-dubai"] },
  { slug: "paint-protection-film-dubai", name: "Paint Protection Film (PPF)", short: "PPF", group: "Body, Paint & Protection", blurb: "Clear protective film against stone chips, scratches and road damage, with flexible coverage.", image: "/media/rolls-royce-cullinan-body-work-dubai-station-one-autos-2.webp", related: ["car-wrapping-dubai", "car-detailing-dubai", "auto-body-shop-dubai"] },
  { slug: "car-wrapping-dubai", name: "Car Wrapping", short: "Wrapping", group: "Body, Paint & Protection", blurb: "Vinyl wraps and colour changes that protect the original paint.", image: "/media/audi-rs7-body-wrap-service-station-one-autos-dubai-1.webp", related: ["paint-protection-film-dubai", "car-modification-dubai", "car-carbon-fiber-works-dubai"] },
  { slug: "car-carbon-fiber-works-dubai", name: "Carbon Fibre Works", short: "Carbon Fibre", group: "Body, Paint & Protection", blurb: "Carbon fibre body parts and interior trims fitted and finished.", image: "/media/lamborghini-urus-perfomante-carbon-works-station-one-autos-dubai-4.webp", related: ["car-modification-dubai", "car-wrapping-dubai", "paint-protection-film-dubai"] },
  { slug: "car-modification-dubai", name: "Car Modification", short: "Modification", group: "Body, Paint & Protection", blurb: "Styling, wheels, body kits and upgrades planned around your car and RTA requirements.", image: "/media/ford-mustang-auto-repair-dubai-station-one-autos-1.webp", related: ["car-carbon-fiber-works-dubai", "car-wrapping-dubai", "car-ecu-programming-dubai"] },
  { slug: "car-detailing-dubai", name: "Car Detailing", short: "Detailing", group: "Body, Paint & Protection", blurb: "Interior and exterior detailing carried out in the workshop, included in every service contract.", image: "/media/body-detailing-bentley-station-one-autos-1.webp", related: ["paint-protection-film-dubai", "auto-body-shop-dubai", "car-wrapping-dubai"], isNew: true },
  { slug: "roadside-assistance-dubai", name: "Roadside Assistance", short: "Roadside", group: "Roadside & Recovery", blurb: "Help when your car stops on the road in Dubai, from jump starts to recovery.", image: "/media/rolls-royce-station-one-autos.webp", related: ["car-towing-dubai", "jump-start-car-dubai", "car-lockout-dubai"] },
  { slug: "car-towing-dubai", name: "Car Towing", short: "Towing", group: "Roadside & Recovery", blurb: "Vehicle recovery and transport to our workshop or a location of your choice.", image: "/media/mercedes-benz-v-class-luxury-van-station-one-autos-1.webp", related: ["roadside-assistance-dubai", "jump-start-car-dubai", "car-lockout-dubai"] },
  { slug: "jump-start-car-dubai", name: "Jump Start Service", short: "Jump Start", group: "Roadside & Recovery", blurb: "Battery jump starts with a test to check whether the battery or charging system is at fault.", image: "/media/land-rover-defender-station-one-autos.webp", related: ["car-battery-replacement-dubai", "roadside-assistance-dubai", "car-towing-dubai"] },
  { slug: "car-lockout-dubai", name: "Car Lockout Service", short: "Lockout", group: "Roadside & Recovery", blurb: "Non-destructive vehicle entry when keys are locked inside or lost.", image: "/media/porsche-gt3-rs-autobiography-station-one-autos-1-1.webp", related: ["car-programming-dubai", "roadside-assistance-dubai", "car-towing-dubai"] },
  { slug: "pre-purchase-car-inspection-dubai", name: "Pre-Purchase Inspection", short: "Pre-Purchase", group: "Ownership", blurb: "An independent inspection and report before you commit to a used car.", image: "/media/mercedes-300ce-24-1991-c124-station-one-autos-3.webp", related: ["computer-diagnostics-dubai", "car-service-dubai", "auto-body-shop-dubai"] },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

/* ------------------------------------------------------------------ brands */
export type BrandItem = { slug: string; name: string; tier: "luxury" | "premium" | "everyday"; match: RegExp };

export const brands: BrandItem[] = [
  { slug: "rolls-royce-service-dubai", name: "Rolls-Royce", tier: "luxury", match: /rolls/i },
  { slug: "bentley-car-service-dubai", name: "Bentley", tier: "luxury", match: /bentley/i },
  { slug: "ferrari-repair-dubai", name: "Ferrari", tier: "luxury", match: /ferrari/i },
  { slug: "lamborghini-service-center-dubai", name: "Lamborghini", tier: "luxury", match: /lamborghini|urus/i },
  { slug: "mclaren-service-repair-dubai", name: "McLaren", tier: "luxury", match: /mclaren/i },
  { slug: "bugatti-service-dubai", name: "Bugatti", tier: "luxury", match: /bugatti/i },
  { slug: "aston-martin-service-center-dubai", name: "Aston Martin", tier: "luxury", match: /aston/i },
  { slug: "maserati-service-center-dubai", name: "Maserati", tier: "luxury", match: /maserati/i },
  { slug: "lotus-car-repair-dubai", name: "Lotus", tier: "luxury", match: /lotus/i },
  { slug: "brabus-repair-dubai", name: "Brabus", tier: "luxury", match: /brabus/i },
  { slug: "mercedes-repair-dubai", name: "Mercedes-Benz", tier: "premium", match: /mercedes/i },
  { slug: "bmw-car-service-dubai", name: "BMW", tier: "premium", match: /bmw/i },
  { slug: "porsche-repair-service-dubai", name: "Porsche", tier: "premium", match: /porsche/i },
  { slug: "audi-repair-dubai", name: "Audi", tier: "premium", match: /audi/i },
  { slug: "range-rover-service-dubai", name: "Range Rover", tier: "premium", match: /range-rover/i },
  { slug: "land-rover-service-dubai", name: "Land Rover", tier: "premium", match: /land-rover|defender/i },
  { slug: "jaguar-repair-dubai", name: "Jaguar", tier: "premium", match: /jaguar/i },
  { slug: "cadillac-service-dubai", name: "Cadillac", tier: "premium", match: /cadillac/i },
  { slug: "lexus-repair-dubai", name: "Lexus", tier: "premium", match: /lexus/i },
  { slug: "tesla-repair-dubai", name: "Tesla", tier: "premium", match: /tesla/i },
  { slug: "genesis-workshop-dubai", name: "Genesis", tier: "premium", match: /genesis/i },
  { slug: "infiniti-repair-dubai", name: "Infiniti", tier: "premium", match: /infinit/i },
  { slug: "lincoln-repair-dubai", name: "Lincoln", tier: "premium", match: /lincoln/i },
  { slug: "volvo-service-dubai", name: "Volvo", tier: "premium", match: /volvo/i },
  { slug: "alfa-romeo-repair-specialist-dubai", name: "Alfa Romeo", tier: "premium", match: /alfa/i },
  { slug: "corvette-service-dubai", name: "Corvette", tier: "premium", match: /corvette/i },
  { slug: "gmc-service-dubai", name: "GMC", tier: "everyday", match: /gmc/i },
  { slug: "chevrolet-service-dubai", name: "Chevrolet", tier: "everyday", match: /chevrolet/i },
  { slug: "camaro-repair-dubai", name: "Camaro", tier: "everyday", match: /camaro/i },
  { slug: "ford-service-center-dubai", name: "Ford", tier: "everyday", match: /ford|mustang/i },
  { slug: "dodge-service-center-dubai", name: "Dodge", tier: "everyday", match: /dodge/i },
  { slug: "chrysler-service-center-dubai", name: "Chrysler", tier: "everyday", match: /chrysler/i },
  { slug: "jeep-service-center-dubai", name: "Jeep", tier: "everyday", match: /jeep/i },
  { slug: "hummer-repair-dubai", name: "Hummer", tier: "everyday", match: /hummer/i },
  { slug: "toyota-service-centre-dubai", name: "Toyota", tier: "everyday", match: /toyota|land-cruiser/i },
  { slug: "honda-service-dubai", name: "Honda", tier: "everyday", match: /honda/i },
  { slug: "mini-cooper-service-dubai", name: "MINI", tier: "everyday", match: /mini/i },
  { slug: "volkswagen-repair-workshop-dubai", name: "Volkswagen", tier: "everyday", match: /volkswagen/i },
  { slug: "hyundai-service-center-dubai", name: "Hyundai", tier: "everyday", match: /hyundai/i },
  { slug: "kia-service-center-dubai", name: "Kia", tier: "everyday", match: /kia/i },
  { slug: "mazda-repair-dubai", name: "Mazda", tier: "everyday", match: /mazda/i },
  { slug: "mitsubishi-repair-center-dubai", name: "Mitsubishi", tier: "everyday", match: /mitsubishi/i },
  { slug: "subaru-service-centre-dubai", name: "Subaru", tier: "everyday", match: /subaru/i },
  { slug: "skoda-service-center-dubai", name: "Skoda", tier: "everyday", match: /skoda/i },
  { slug: "mg-car-service-dubai", name: "MG", tier: "everyday", match: /\bmg-/i },
  { slug: "peugeot-repair-dubai", name: "Peugeot", tier: "everyday", match: /peugeot/i },
  { slug: "renault-service-center-dubai", name: "Renault", tier: "everyday", match: /renault/i },
  { slug: "fiat-service-workshop-dubai", name: "Fiat", tier: "everyday", match: /fiat/i },
];

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

/** Brand-specific service pages that existed on the legacy site: /brands/<brand>/<service>/ */
export const brandServiceLabels: Record<string, string> = {
  "ac-repair": "AC Repair",
  "engine-repair": "Engine Repair",
  "engine-service": "Engine Service",
  "transmission-repair": "Transmission Repair",
  "transmissions-repair": "Transmission Repair",
  "transmission-service": "Transmission Service",
  "suspension-repair": "Suspension Repair",
  "electrical-repair": "Electrical Repair",
  "tyre-repair": "Tyre Repair",
  "tyre-replacement": "Tyre Replacement",
  "battery-change": "Battery Change",
  "battery-replacement": "Battery Replacement",
  "brake-service": "Brake Service",
  "brake-repair": "Brake Repair",
  "wheel-alignment": "Wheel Alignment",
  "paint-protection-film": "Paint Protection Film",
};

/** Maps a brand sub-service to the general service page for internal linking. */
export const brandServiceToService: Record<string, string> = {
  "ac-repair": "car-ac-repair-dubai",
  "engine-repair": "car-engine-repair-dubai",
  "engine-service": "car-engine-repair-dubai",
  "transmission-repair": "car-transmission-repair-dubai",
  "transmissions-repair": "car-transmission-repair-dubai",
  "transmission-service": "car-transmission-repair-dubai",
  "suspension-repair": "car-suspension-repair-dubai",
  "electrical-repair": "car-electrical-repair-dubai",
  "tyre-repair": "tyre-repair-dubai",
  "tyre-replacement": "tyre-repair-dubai",
  "battery-change": "car-battery-replacement-dubai",
  "battery-replacement": "car-battery-replacement-dubai",
  "brake-service": "car-brake-repair-dubai",
  "brake-repair": "car-brake-repair-dubai",
  "wheel-alignment": "wheel-alignment-dubai",
  "paint-protection-film": "paint-protection-film-dubai",
};

/* ------------------------------------------------------------- portfolio */
/** Vehicles photographed at the Al Quoz workshop (labels come from the original file names). */
export const portfolio = [
  { src: "/media/lamborghini-urus-2023-1.webp", make: "Lamborghini", model: "Urus", year: "2023", brand: "lamborghini-service-center-dubai" },
  { src: "/media/mclaren-570s-2018-station-one-autos-1.webp", make: "McLaren", model: "570S", year: "2018", brand: "mclaren-service-repair-dubai" },
  { src: "/media/ferrari-488gtb-2015-station-one-autos-3.webp", make: "Ferrari", model: "488 GTB", year: "2015", brand: "ferrari-repair-dubai" },
  { src: "/media/rolls-royce-ghost-2019-body-works-station-one-autos-dubai.webp", make: "Rolls-Royce", model: "Ghost", year: "2019", brand: "rolls-royce-service-dubai" },
  { src: "/media/rolls-royce-cullinan-body-work-dubai-station-one-autos-2.webp", make: "Rolls-Royce", model: "Cullinan", year: "", brand: "rolls-royce-service-dubai" },
  { src: "/media/porsche-gt3-rs-autobiography-station-one-autos-1-1.webp", make: "Porsche", model: "911 GT3 RS", year: "", brand: "porsche-repair-service-dubai" },
  { src: "/media/mercedes-gle-53-2020-1.webp", make: "Mercedes-AMG", model: "GLE 53", year: "2020", brand: "mercedes-repair-dubai" },
  { src: "/media/bmw-x5-2019-station-one-autos-2.webp", make: "BMW", model: "X5", year: "2019", brand: "bmw-car-service-dubai" },
  { src: "/media/land-rover-defender-station-one-autos.webp", make: "Land Rover", model: "Defender", year: "", brand: "land-rover-service-dubai" },
  { src: "/media/aston-martin-dbs-station-one-autos-dubai-6-1.webp", make: "Aston Martin", model: "DBS", year: "", brand: "aston-martin-service-center-dubai" },
  { src: "/media/chevrolet-corvette-c8-station-one-autos-dubai-1.webp", make: "Chevrolet", model: "Corvette C8", year: "", brand: "corvette-service-dubai" },
  { src: "/media/lotus-evora-gt-auto-repair-station-one-autos-dubai-4.webp", make: "Lotus", model: "Evora GT", year: "", brand: "lotus-car-repair-dubai" },
  { src: "/media/mercedes-300ce-24-1991-c124-station-one-autos-3.webp", make: "Mercedes-Benz", model: "300CE-24 (C124)", year: "1991", brand: "mercedes-repair-dubai" },
  { src: "/media/tesla-cybertruck-station-one-autos-2-1.webp", make: "Tesla", model: "Cybertruck", year: "", brand: "tesla-repair-dubai" },
];

/** Areas listed on the legacy homepage, grouped as the business grouped them. */
export const areas = [
  { group: "Near our workshop", items: ["Al Quoz Industrial Area 1", "Al Barsha", "Al Safa", "Al Manara", "Umm Al Sheif", "Umm Suqeim", "Al Wasl", "Al Sufouh"] },
  { group: "Central Dubai", items: ["Downtown Dubai", "Business Bay", "Jumeirah", "Al Satwa", "Sheikh Zayed Road", "Deira"] },
  { group: "Marina & Emirates Living", items: ["Dubai Marina", "Palm Jumeirah", "Jumeirah Lake Towers (JLT)", "Emirates Hills", "The Springs", "The Meadows", "Jumeirah Park"] },
  { group: "Residential communities", items: ["Dubai Hills Estate", "Jumeirah Village Circle (JVC)", "Motor City", "Dubai Sports City", "Arabian Ranches", "Dubai Investments Park (DIP)", "Jumeirah Golf Estates"] },
];

/** Only use photographs that actually show this make. */
export function brandImage(slug: string, docImages: { src: string }[]) {
  const b = brandBySlug[slug];
  const own = b ? docImages.find((i) => b.match.test(i.src)) : undefined;
  if (own) return own.src;
  return portfolio.find((p) => p.brand === slug)?.src;
}

/** Areas of the car a visitor can pick on the showroom photo, each linked to existing service pages. */
export type Zone = {
  id: string;
  label: string;
  /** Hotspot position on the McLaren 570S side photo, in % of width and height. */
  at: [number, number];
  text: string;
  services: { name: string; href: string }[];
};

export const zones: Zone[] = [
  {
    id: "engine",
    label: "Engine & electronics",
    at: [31, 42],
    text: "Warning lights, misfires, overheating and electrical faults start with fault codes, live data and a hands-on check.",
    services: [
      { name: "Computer Diagnostics", href: "/services/computer-diagnostics-dubai/" },
      { name: "Car Engine Repair", href: "/services/car-engine-repair-dubai/" },
      { name: "Car Electrical Repair", href: "/services/car-electrical-repair-dubai/" },
      { name: "ECU Programming", href: "/services/car-ecu-programming-dubai/" },
      { name: "Battery Replacement", href: "/services/car-battery-replacement-dubai/" },
    ],
  },
  {
    id: "wheels",
    label: "Brakes, tyres & suspension",
    at: [76.5, 66],
    text: "Noise, vibration, pulling and uneven tyre wear usually trace back to brakes, alignment or the suspension.",
    services: [
      { name: "Brake Repair", href: "/services/car-brake-repair-dubai/" },
      { name: "Car Suspension Repair", href: "/services/car-suspension-repair-dubai/" },
      { name: "Wheel Alignment", href: "/services/wheel-alignment-dubai/" },
      { name: "Tyre Repair", href: "/services/tyre-repair-dubai/" },
    ],
  },
  {
    id: "cabin",
    label: "Cabin & air conditioning",
    at: [50, 36],
    text: "Warm air, weak airflow or smells from the vents: AC diagnosis, leak detection and recharge with the correct refrigerant.",
    services: [
      { name: "Car AC Repair", href: "/services/car-ac-repair-dubai/" },
      { name: "Car Detailing", href: "/services/car-detailing-dubai/" },
    ],
  },
  {
    id: "body",
    label: "Paint, film & bodywork",
    at: [63, 60],
    text: "Paint protection film, wraps, carbon fibre parts, accident repair and paintwork, finished in our Al Quoz workshop.",
    services: [
      { name: "Paint Protection Film (PPF)", href: "/services/paint-protection-film-dubai/" },
      { name: "Car Wrapping", href: "/services/car-wrapping-dubai/" },
      { name: "Auto Body Shop", href: "/services/auto-body-shop-dubai/" },
      { name: "Carbon Fibre Works", href: "/services/car-carbon-fiber-works-dubai/" },
      { name: "Car Modification", href: "/services/car-modification-dubai/" },
    ],
  },
  {
    id: "drivetrain",
    label: "Gearbox & drivetrain",
    at: [13, 56],
    text: "Slipping, harsh or delayed gear changes and transmission warnings, diagnosed before any rebuild or replacement.",
    services: [
      { name: "Car Transmission Repair", href: "/services/car-transmission-repair-dubai/" },
      { name: "Car Gearbox Repair", href: "/services/car-gearbox-repair-dubai/" },
      { name: "Car Service & Maintenance", href: "/services/car-service-dubai/" },
    ],
  },
];

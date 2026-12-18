/** Areas of the car a visitor can pick in the 3D showroom, each linked to existing service pages. */
export type Zone = {
  id: string;
  label: string;
  /** Position on the normalised car (metres; +z is the front, +x the right-hand side). */
  pos: [number, number, number];
  /** Direction the hotspot faces, used to hide it when that side of the car is turned away. */
  normal: [number, number, number];
  /** Camera position used when the zone is selected. */
  view: [number, number, number];
  text: string;
  services: { name: string; href: string }[];
};

export const zones: Zone[] = [
  {
    id: "engine",
    label: "Engine & electronics",
    pos: [0, 0.82, 1.45],
    normal: [0, 0.6, 1],
    view: [2.6, 2.2, 5.6],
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
    pos: [1.0, 0.38, 1.42],
    normal: [1, 0, 0.25],
    view: [5.4, 0.9, 3.2],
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
    pos: [0, 1.18, -0.1],
    normal: [0, 1, 0],
    view: [3.2, 4.4, 2.4],
    text: "Warm air, weak airflow or smells from the vents: AC diagnosis, leak detection and recharge with the correct refrigerant.",
    services: [
      { name: "Car AC Repair", href: "/services/car-ac-repair-dubai/" },
      { name: "Car Detailing", href: "/services/car-detailing-dubai/" },
    ],
  },
  {
    id: "body",
    label: "Paint, film & bodywork",
    pos: [1.02, 0.72, -0.35],
    normal: [1, 0.1, 0],
    view: [5.8, 1.6, -0.6],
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
    pos: [0, 0.55, -2.15],
    normal: [0, 0.2, -1],
    view: [-3.2, 1.7, -5.4],
    text: "Slipping, harsh or delayed gear changes and transmission warnings, diagnosed before any rebuild or replacement.",
    services: [
      { name: "Car Transmission Repair", href: "/services/car-transmission-repair-dubai/" },
      { name: "Car Gearbox Repair", href: "/services/car-gearbox-repair-dubai/" },
      { name: "Car Service & Maintenance", href: "/services/car-service-dubai/" },
    ],
  },
];

/** Service contract packages exactly as published on stationoneautos.com/service-contracts/ (December 2026). */
export const contractPlans = [
  { cylinders: 4, name: "4 Cylinder Service Contract", price: 3999, was: 5000 },
  { cylinders: 6, name: "6 Cylinder Service Contract", price: 4999, was: 6000 },
  { cylinders: 8, name: "8 Cylinder Service Contract", price: 5999, was: 7000 },
  { cylinders: 10, name: "10 Cylinder Service Contract", price: 6999, was: 8000, popular: true },
  { cylinders: 12, name: "12 Cylinder Service Contract", price: 7999, was: 9000 },
];

/** Benefits are identical for every package on the live site. */
export const contractBenefits = {
  coverage: ["60,000 km coverage", "No time limit", "5 minor services", "1 major service", "All original parts & fluids"],
  care: ["Complete car detailing", "Free car wash & service", "Free battery voltage test", "Free headlight refining"],
  convenience: ["Free pickup & drop-off", "24/7 roadside assistance", "RTA passing assistance"],
  savings: ["20% off labour", "10% off parts"],
};

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

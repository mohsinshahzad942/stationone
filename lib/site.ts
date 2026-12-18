/**
 * Single source of truth for business facts (NAP, hours, contact links).
 * Every value here was verified against the live stationoneautos.com site
 * during the December 2026 audit. Change it here and it updates everywhere:
 * header, footer, contact page, structured data and WhatsApp links.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://stationoneautos.com").replace(/\/$/, "");

export const business = {
  name: "Station One Autos",
  legalTagline: "Station One Auto Services",
  description:
    "Station One Autos is an independent luxury and multi-brand car workshop in Al Quoz Industrial Area 1, Dubai, offering diagnostics, mechanical and electrical repairs, servicing, bodywork, paint protection film, wrapping and detailing.",
  phone: "+971 58 652 2602",
  phoneE164: "+971586522602",
  phoneSecondary: "+971 58 652 2604",
  phoneSecondaryE164: "+971586522604",
  whatsapp: "971586522602",
  email: "info@stationoneautos.com",
  address: {
    street: "18th Street, Al Quoz Industrial Area 1",
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
    countryName: "United Arab Emirates",
  },
  geo: { lat: 25.1385633, lng: 55.2332961 },
  mapsUrl: "https://maps.app.goo.gl/tdg29k7hKfZLcdWd6",
  mapsEmbed:
    "https://maps.google.com/maps?q=Station%20One%20Autos%2C%2018th%20Street%2C%20Al%20Quoz%20Industrial%20Area%201%2C%20Dubai&t=m&z=15&output=embed&iwloc=near",
  googleReviewsUrl: "https://www.google.com/maps/place/Station+One+Autos/data=!4m2!3m1!1s0x0:0xbe9c6570235fb408",
  // Visible on the live site: "Monday – Saturday 8:00 AM – 10:00 PM, Sunday closed".
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "22:00" },
  ],
  hoursLabel: "Monday to Saturday, 8:00 AM – 10:00 PM",
  closedLabel: "Sunday closed",
  socials: {
    instagram: "https://www.instagram.com/stationoneautos",
    facebook: "https://www.facebook.com/stationoneautos",
    tiktok: "https://www.tiktok.com/@stationoneautos",
    youtube: "https://www.youtube.com/@StationOneAutos",
    linkedin: "https://www.linkedin.com/company/station-one-auto-services/",
  },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.locality}, ${business.address.countryName}`;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello Station One Autos, I would like to book an appointment for my car.";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${business.phoneE164}`;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/brands/", label: "Brands" },
  { href: "/service-contracts/", label: "Service Contracts" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Journal" },
  { href: "/contact/", label: "Contact" },
] as const;

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

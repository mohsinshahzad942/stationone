import Link from "next/link";
import { brands } from "@/lib/catalogue";

const tiers = [
  { k: "luxury", label: "Luxury & supercar" },
  { k: "premium", label: "Premium" },
  { k: "everyday", label: "Everyday & American" },
] as const;

export default function BrandIndex({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <div className="grid gap-12 md:grid-cols-3">
      {tiers.map((t) => (
        <div key={t.k}>
          <p className="eyebrow eyebrow-gold">{t.label}</p>
          <ul className="mt-5 border-t border-line">
            {brands.filter((b) => b.tier === t.k).map((b) => (
              <li key={b.slug} className="border-b border-line">
                <Link href={`/brands/${b.slug}/`} className={`group flex items-center justify-between py-3 ${size === "lg" ? "text-xl" : "text-base"} text-silver transition-colors hover:text-bone`}>
                  <span>{b.name}</span>
                  <span aria-hidden className="h-px w-0 bg-champagne transition-all duration-500 group-hover:w-10" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

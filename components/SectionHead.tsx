export default function SectionHead({ eyebrow, title, text, id, align = "split" }: { eyebrow: string; title: React.ReactNode; text?: React.ReactNode; id?: string; align?: "split" | "stack" }) {
  return (
    <div className={`reveal grid gap-6 ${align === "split" ? "md:grid-cols-12 md:items-end" : ""}`}>
      <div className={align === "split" ? "md:col-span-7" : ""}>
        <p className="eyebrow eyebrow-gold">{eyebrow}</p>
        <h2 id={id} className="display display-l mt-5">{title}</h2>
      </div>
      {text && <div className={`lede ${align === "split" ? "md:col-span-4 md:col-start-9" : "mt-2 max-w-2xl"}`}>{text}</div>}
    </div>
  );
}

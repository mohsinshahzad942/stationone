import Breadcrumbs from "@/components/Breadcrumbs";
import { Blocks } from "@/components/RichContent";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const doc = getPage("/privacy-policy/")!;
export const metadata = pageMetadata({ title: "Privacy Policy | Station One Autos", description: "How Station One Autos collects, uses and protects personal information submitted through stationoneautos.com.", path: "/privacy-policy/" });

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:pt-36">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy/" }]} />
      <h1 className="display display-l mt-12">Privacy Policy</h1>
      <div className="prose-auto mt-10">
        <Blocks blocks={doc.intro} />
        {doc.sections.map((s) => (
          <section key={s.heading}>
            {s.heading !== "Privacy Policy" && <h2>{s.heading}</h2>}
            <Blocks blocks={s.blocks} />
          </section>
        ))}
      </div>
    </article>
  );
}

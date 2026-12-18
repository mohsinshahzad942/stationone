import BlogIndexView from "@/components/BlogIndexView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Car Care Journal | Repair Guides & Service Costs in Dubai | Station One Autos",
  description: "Repair guides, service cost explainers and model-specific fault articles for Rolls-Royce, Land Rover, Mercedes-Benz and more, written by the Station One Autos workshop in Dubai.",
  path: "/blog/",
});

export default function BlogPage() {
  return <BlogIndexView crumbs={[{ name: "Journal", href: "/blog/" }]} title="The workshop journal" intro="Repair guides, service cost explainers and fault articles written for Dubai drivers by the Station One Autos team." />;
}

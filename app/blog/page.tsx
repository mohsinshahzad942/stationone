import BlogIndexView from "@/components/BlogIndexView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Car Repair Guides & Service Costs | Station One Autos",
  description: "Repair guides, service cost explainers and fault articles for Rolls-Royce, Land Rover, Mercedes-Benz and more, from our workshop in Al Quoz, Dubai.",
  path: "/blog/",
});

export default function BlogPage() {
  return <BlogIndexView crumbs={[{ name: "Journal", href: "/blog/" }]} title="The workshop journal" intro="Repair guides, service cost explainers and fault articles written for Dubai drivers by the Station One Autos team." />;
}

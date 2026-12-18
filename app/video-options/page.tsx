import VideoDemos from "@/components/video/VideoDemos";
import { pageMetadata } from "@/lib/seo";

// Internal preview page for choosing a video style. Not linked, not in the sitemap, not indexed.
export const metadata = pageMetadata({
  title: "Video playback options | Station One Autos",
  description: "Preview of the video playback styles available for the Station One Autos website.",
  path: "/video-options/",
  noindex: true,
});

export default function VideoOptionsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-32 pt-32 md:px-10 md:pt-40">
      <p className="eyebrow eyebrow-gold">Preview only</p>
      <h1 className="display display-l mt-5">Video playback options</h1>
      <p className="lede mt-6 max-w-2xl">
        Seven ways a video can play on the site. Options 2 to 7 use a sample clip made from the workshop&rsquo;s own car photos;
        your real footage would replace it.
      </p>
      <div className="mt-20">
        <VideoDemos youtubeId="kcmsiSST05M" />
      </div>
    </div>
  );
}

import PageContent from "./PageContent";
import { getSiteContent } from "@/sanity/lib/content";
import { pickContent } from "@/sanity/lib/pick";
import { ContentProvider } from "@/sanity/lib/provider";

export default async function Page() {
  const content = await getSiteContent();
  return (
    <ContentProvider
      content={pickContent(content, [
        "app_stay_connected_page",
        "contactDetails",
        "facebookUrl",
        "youtubeChannels",
      ])}
    >
      <PageContent />
    </ContentProvider>
  );
}

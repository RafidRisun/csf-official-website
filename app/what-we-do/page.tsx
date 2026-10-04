import PageContent from "./PageContent";
import { getSiteContent } from "@/sanity/lib/content";
import { pickContent } from "@/sanity/lib/pick";
import { ContentProvider } from "@/sanity/lib/provider";

export default async function Page() {
  const content = await getSiteContent();
  return (
    <ContentProvider
      content={pickContent(content, [
        "app_what_we_do_our_services_page",
        "app_what_we_do_page",
        "assistiveDevicesData",
        "news",
        "research",
        "services",
      ])}
    >
      <PageContent />
    </ContentProvider>
  );
}

import PageContent from "./PageContent";
import { getSiteContent } from "@/sanity/lib/content";
import { pickContent } from "@/sanity/lib/pick";
import { ContentProvider } from "@/sanity/lib/provider";

export default async function Page() {
  const content = await getSiteContent();
  return (
    <ContentProvider
      content={pickContent(content, [
        "app_who_we_are_page",
        "app_who_we_are_frameworks_and_values",
        "partners",
        "milestones",
        "networks",
        "components_InteractiveMap",
      ])}
    >
      <PageContent />
    </ContentProvider>
  );
}

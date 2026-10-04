import PageContent from "./PageContent";
import { getSiteContent } from "@/sanity/lib/content";
import { pickContent } from "@/sanity/lib/pick";
import { ContentProvider } from "@/sanity/lib/provider";

export default async function Page() {
  const content = await getSiteContent();
  return (
    <ContentProvider
      content={pickContent(content, [
        "app_work_with_us_vacancy_detail_page",
        "openingData",
      ])}
    >
      <PageContent />
    </ContentProvider>
  );
}

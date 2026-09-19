import PageHeader from "@/components/PageHeader";
import ResourceLibraryBrowser from "@/components/resources/ResourceLibraryBrowser";
import type { ResourceCollection } from "@/constants/resources";

export default function ResourcesBrowser({
  categories,
}: {
  categories: ResourceCollection[];
}) {
  return (
    <main className="flex w-full flex-col overflow-hidden bg-white">
      <PageHeader imageUrl="/images/wheelchair.JPG" title="Resources" />

      <section className="w-full py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
          <ResourceLibraryBrowser
            categories={categories}
            idPrefix="resources-library"
          />
        </div>
      </section>
    </main>
  );
}

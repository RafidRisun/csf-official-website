import ResourceLibraryBrowser from "@/components/resources/ResourceLibraryBrowser";
import { getResourceLibrary } from "@/lib/resources";

export default async function AdvocacyResourceLibrary() {
  const categories = await getResourceLibrary();

  return (
    <section
      aria-labelledby="advocacy-resource-library-heading"
      className="mt-14 border-t border-black/10 pt-10"
    >
      <div className="mb-10 grid gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <p className="font-lato text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Advocacy materials
          </p>
          <h2
            id="advocacy-resource-library-heading"
            className="mt-2 font-afacad text-3xl font-bold text-black sm:text-4xl"
          >
            Browse Our Resources
          </h2>
        </div>
        <p className="border-l-4 border-primary pl-5 font-lato text-sm leading-7 text-black/65 sm:text-base">
          Browse each category and open the full-resolution image, PDF, or media
          file in a new browser tab.
        </p>
      </div>

      <ResourceLibraryBrowser
        categories={categories}
        idPrefix="advocacy-resource-library"
      />
    </section>
  );
}

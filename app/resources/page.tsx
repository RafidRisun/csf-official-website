import ResourcesBrowser from "@/components/resources/ResourcesBrowser";
import { getResourceLibrary } from "@/lib/resources";

export default async function Resources() {
  const categories = await getResourceLibrary();

  return <ResourcesBrowser categories={categories} />;
}

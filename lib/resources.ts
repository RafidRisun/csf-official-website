import type {
  ResourceCollection,
  ResourceFormat,
  ResourceItem,
} from "@/constants/resources";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const imageExtensions = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
]);
const videoExtensions = new Set([".mp4", ".mov", ".webm"]);
const supportedExtensions = new Set([
  ...imageExtensions,
  ...videoExtensions,
  ".pdf",
]);

const titleOverrides: Record<string, string> = {
  "CSF at a glance v2": "CSF at a Glance",
  "Early detection": "Early Detection",
  "Type of disabilities": "Types of Disabilities",
  "What is BCPR": "What is BCPR?",
};

const pdfThumbnailOverrides: Record<string, string> = {
  "CSF at a glance v2.pdf":
    "/images/resources/thumbnails/csf-at-a-glance.png",
  "Poster1.pdf": "/images/resources/thumbnails/poster1.png",
  "Poster2.pdf": "/images/resources/thumbnails/poster2.png",
  "Poster3.pdf": "/images/resources/thumbnails/poster3.png",
  "সেরিব্রাল পালসি কি.pdf":
    "/images/resources/thumbnails/cerebral-palsy-bangla.png",
};

function getDisplayTitle(value: string) {
  const stem = path.parse(value).name;
  return titleOverrides[stem] ?? stem.replaceAll(/[-_]+/g, " ");
}

function getCategoryName(folderName: string) {
  return folderName
    .replaceAll(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getFormat(extension: string): ResourceFormat {
  if (extension === ".pdf") return "PDF";
  if (videoExtensions.has(extension)) return "Video";
  return "Image";
}

function getPublicHref(relativePath: string) {
  return `/${relativePath
    .split(path.sep)
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
}

function getPublicImageTitle(relativePath: string) {
  const parsedPath = path.parse(relativePath);
  const title = getDisplayTitle(parsedPath.base);

  if (!/^\d+$/.test(parsedPath.name)) {
    return title.charAt(0).toUpperCase() + title.slice(1);
  }

  const parentFolder = path.basename(parsedPath.dir);
  return `${getCategoryName(parentFolder)} ${title}`;
}

async function getPublicImagePaths(
  directory: string,
  relativeDirectory = "",
): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const imagePaths = await Promise.all(
    entries.map(async (entry) => {
      const relativePath = path.join(relativeDirectory, entry.name);

      if (entry.isDirectory()) {
        return getPublicImagePaths(path.join(directory, entry.name), relativePath);
      }

      return entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())
        ? [relativePath]
        : [];
    }),
  );

  return imagePaths.flat();
}

async function getAllPublicImages(publicRoot: string): Promise<ResourceItem[]> {
  const imagePaths = await getPublicImagePaths(publicRoot);
  const resources = await Promise.all(
    imagePaths.map(async (relativePath) => {
      const href = getPublicHref(relativePath);
      const fileDetails = await stat(path.join(publicRoot, relativePath));
      const relativeFolder = path.dirname(relativePath);
      const folderLabel =
        relativeFolder === "."
          ? "the public folder"
          : relativeFolder
              .split(path.sep)
              .map(getCategoryName)
              .join(" / ");

      return {
        title: getPublicImageTitle(relativePath),
        description: `From ${folderLabel}. Open this image at its full resolution.`,
        href,
        thumbnail: href,
        format: "Image",
        year: String(fileDetails.mtime.getFullYear()),
      } satisfies ResourceItem;
    }),
  );

  return resources.sort((first, second) =>
    first.title.localeCompare(second.title, "en", { numeric: true }),
  );
}

async function getResourcesFromFolder(
  resourceRoot: string,
  folderName: string,
): Promise<ResourceItem[]> {
  const categoryDirectory = path.join(resourceRoot, folderName);
  const entries = await readdir(categoryDirectory, { withFileTypes: true });

  const resources = await Promise.all(
    entries
      .filter((entry) => {
        const extension = path.extname(entry.name).toLowerCase();
        return entry.isFile() && supportedExtensions.has(extension);
      })
      .map(async (entry) => {
        const extension = path.extname(entry.name).toLowerCase();
        const format = getFormat(extension);
        const href = `/images/resources/${encodeURIComponent(folderName)}/${encodeURIComponent(entry.name)}`;
        const fileDetails = await stat(path.join(categoryDirectory, entry.name));

        return {
          title: getDisplayTitle(entry.name),
          description:
            format === "PDF"
              ? "Open this CSF Global resource as a PDF document."
              : format === "Video"
                ? "Open this CSF Global media resource in a new browser tab."
                : "Open this CSF Global resource at its full resolution.",
          href,
          thumbnail:
            format === "PDF"
              ? pdfThumbnailOverrides[entry.name]
              : format === "Image"
                ? href
                : undefined,
          format,
          year: String(fileDetails.mtime.getFullYear()),
        } satisfies ResourceItem;
      }),
  );

  return resources.sort((first, second) =>
    first.title.localeCompare(second.title, "en"),
  );
}

export async function getResourceLibrary(): Promise<ResourceCollection[]> {
  const publicRoot = path.join(process.cwd(), "public");
  const resourceRoot = path.join(
    publicRoot,
    "images",
    "resources",
  );
  const entries = await readdir(resourceRoot, { withFileTypes: true });
  const categoryFolders = entries
    .filter(
      (entry) => entry.isDirectory() && entry.name.toLowerCase() !== "thumbnails",
    )
    .map((entry) => entry.name)
    .sort((first, second) => first.localeCompare(second, "en"));

  return Promise.all(
    categoryFolders.map(async (folderName) => {
      const folderResources = await getResourcesFromFolder(
        resourceRoot,
        folderName,
      );

      if (folderName.toLowerCase() !== "media") {
        return {
          name: getCategoryName(folderName),
          slug: folderName,
          resources: folderResources,
        };
      }

      const publicImages = await getAllPublicImages(publicRoot);
      const resourcesByHref = new Map(
        [...folderResources, ...publicImages].map((resource) => [
          resource.href,
          resource,
        ]),
      );

      return {
        name: getCategoryName(folderName),
        slug: folderName,
        resources: [...resourcesByHref.values()],
      };
    }),
  );
}

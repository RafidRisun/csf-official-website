"use client";

import Link from "next/link";
import { useSiteContent } from "@/sanity/lib/provider";

export default function NotFound() {
  const { app_not_found: copy } = useSiteContent();
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start gap-6 px-4 py-24">
      <h1 className="font-afacad text-5xl font-bold text-primary">
        {copy.title}
      </h1>
      <p className="font-lato text-lg text-black/70">{copy.description}</p>
      <Link
        href={copy.homeHref}
        className="bg-primary px-6 py-3 font-lato font-bold text-white hover:bg-black"
      >
        {copy.homeLabel}
      </Link>
    </main>
  );
}

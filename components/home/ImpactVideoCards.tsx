"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { formatContent } from "@/sanity/lib/format";

type Video = {
  id: string;
  title: string;
  category: string;
  duration: string;
};

export default function ImpactVideoCards({
  videos,
  playLabel,
  closeLabel,
  watchLabel,
}: {
  videos: Video[];
  playLabel: string;
  closeLabel: string;
  watchLabel: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <>
      <ul className="grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-5 overflow-x-auto p-1 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id} className="snap-start">
            <button
              type="button"
              aria-label={
                formatContent(playLabel, { value0: video.title }) || video.title
              }
              aria-haspopup="dialog"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setActiveVideo(video);
                dialog.current?.showModal();
              }}
              className="group block h-full w-full cursor-pointer overflow-hidden border border-black/10 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="relative grid aspect-video place-items-center overflow-hidden bg-secondary">
                <Image
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                />
                <span className="relative grid size-14 place-items-center rounded-full bg-primary text-white shadow-md">
                  <Play aria-hidden="true" className="ml-0.5 size-6 fill-current" />
                </span>
                {video.duration && (
                  <span className="absolute right-3 bottom-3 rounded bg-black/85 px-2 py-1 font-lato text-xs text-white">
                    {video.duration}
                  </span>
                )}
              </span>
              <span className="block p-5">
                {video.category && (
                  <span className="block font-lato text-xs font-bold tracking-wide text-primary uppercase">
                    {video.category}
                  </span>
                )}
                <span className="mt-1 block font-afacad text-2xl leading-tight font-bold text-secondary">
                  {video.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="impact-video-title"
        onClose={() => {
          setActiveVideo(null);
          trigger.current?.focus();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto bg-secondary p-4 text-white backdrop:bg-black/75 sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3
            id="impact-video-title"
            className="font-afacad text-xl font-bold sm:text-2xl"
          >
            {activeVideo?.title}
          </h3>
          <button
            type="button"
            aria-label={closeLabel || "Close video"}
            onClick={() => dialog.current?.close()}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {activeVideo && (
          <>
            <iframe
              title={activeVideo.title}
              src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video w-full bg-black"
            />
            {watchLabel && (
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-lato text-sm underline underline-offset-4"
              >
                {watchLabel}
              </a>
            )}
          </>
        )}
      </dialog>
    </>
  );
}

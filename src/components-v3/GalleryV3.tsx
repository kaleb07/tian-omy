"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import cloudinaryLoader from "@/lib/cloudinary-loader";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { Reveal, headingClass } from "./ui";

const images = weddingV3.gallery;
const SWIPE_THRESHOLD_PX = 40;

/** Baris berisi 3 dan 2 foto bergantian; baris 2 foto lebarnya bergantian. */
function buildRows(total: number) {
  const rows: { indexes: number[]; columns: string }[] = [];
  let start = 0;
  while (start < total) {
    const row = rows.length;
    const size = Math.min(row % 2 === 0 ? 3 : 2, total - start);
    const columns = size === 3 ? "1fr 1fr 1fr" : size === 1 ? "1fr" : row % 4 === 1 ? "3fr 2fr" : "2fr 3fr";
    rows.push({ indexes: Array.from({ length: size }, (_, i) => start + i), columns });
    start += size;
  }
  return rows;
}

const rows = buildRows(images.length);

export function GalleryV3({ onVideoPlay, onVideoStop }: { onVideoPlay: () => void; onVideoStop: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef(0);
  const [active, setActive] = useState(0);

  function open(index: number) {
    setActive(index);
    dialogRef.current?.showModal();
  }

  function move(step: number) {
    setActive((current) => (current + step + images.length) % images.length);
  }

  return (
    <section id="gallery" className="bg-[#242424] px-6 py-24">
      <Reveal className="text-center">
        <h2 className={headingClass}>{copyV3.gallery.title}</h2>
        <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-white/85">{copyV3.gallery.subtitle}</p>
      </Reveal>

      <Reveal className="mt-10">
        <video
          controls
          playsInline
          preload="none"
          poster={cloudinaryLoader({ src: weddingV3.galleryVideo.poster, width: 1000 })}
          onPlay={onVideoPlay}
          onPause={onVideoStop}
          className="aspect-video w-full rounded-xl bg-black object-cover"
        >
          <source src={weddingV3.galleryVideo.src} type="video/mp4" />
        </video>
      </Reveal>

      <div className="mt-2 flex flex-col gap-2">
        {rows.map((row) => (
          <Reveal key={row.indexes[0]}>
            <div
              className={`grid gap-2 ${row.indexes.length === 3 ? "h-46" : "h-70"}`}
              style={{ gridTemplateColumns: row.columns }}
            >
              {row.indexes.map((index) => (
                <button
                  key={images[index].src}
                  type="button"
                  onClick={() => open(index)}
                  aria-label={`Perbesar ${images[index].alt}`}
                  className="relative cursor-pointer overflow-hidden rounded-xl bg-black/40"
                >
                  <Image
                    src={images[index].src}
                    alt={images[index].alt}
                    fill
                    sizes="(min-width: 1025px) 280px, 60vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 text-sm leading-6">
        <p>{copyV3.gallery.quote}</p>
        <p className="mt-3 text-right font-medium">{copyV3.gallery.source}</p>
      </Reveal>

      <dialog
        ref={dialogRef}
        aria-label={copyV3.gallery.title}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const distance = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(distance) > SWIPE_THRESHOLD_PX) move(distance > 0 ? -1 : 1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black/95 text-white"
      >
        <div className="absolute inset-x-0 top-16 bottom-20">
          <Image src={images[active].src} alt={images[active].alt} fill sizes="100vw" className="object-contain" />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Tutup galeri"
          className="absolute top-3 right-3 size-11 cursor-pointer text-3xl leading-none"
        >
          ×
        </button>
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-6">
          <button type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya" className="size-11 cursor-pointer text-xl">
            ←
          </button>
          <span className="text-sm tabular-nums">
            {active + 1} / {images.length}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Foto berikutnya" className="size-11 cursor-pointer text-xl">
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}

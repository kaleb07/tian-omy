"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { Reveal, headingClass } from "./ui";

const images = weddingV3.gallery;
const SWIPE_THRESHOLD_PX = 40;

const altText = (index: number) => `Foto ${index + 1}`;

const SMALL = "aspect-2/3";

/**
 * Pola grid (3 kolom) yang dipakai bergantian; tiap entri adalah kelas satu foto.
 * Foto besar 2x2 tetap berasio 2:3, jadi hanya foto selebar layar yang sedikit terpotong atas-bawahnya.
 */
const PATTERNS = [
  // Tiga foto sejajar
  [SMALL, SMALL, SMALL],
  // Satu besar di kiri, dua kecil bertumpuk di kanan
  ["col-span-2 row-span-2", SMALL, SMALL],
  // Dua kecil bertumpuk di kiri, satu besar di kanan
  [`col-start-1 row-start-1 ${SMALL}`, `col-start-1 row-start-2 ${SMALL}`, "col-span-2 col-start-2 row-span-2 row-start-1"],
  // Satu foto selebar layar
  ["col-span-3 aspect-square"],
];

function buildBlocks(total: number) {
  const blocks: { index: number; className: string }[][] = [];
  let start = 0;
  while (start < total) {
    const pattern = PATTERNS[blocks.length % PATTERNS.length];
    const remaining = total - start;
    // Sisa foto yang tidak cukup untuk satu pola ditampilkan sejajar.
    const classes = remaining >= pattern.length ? pattern : Array<string>(remaining).fill(SMALL);
    const first = start;
    blocks.push(classes.map((className, i) => ({ index: first + i, className })));
    start += classes.length;
  }
  return blocks;
}

const blocks = buildBlocks(images.length);

export function GalleryV3() {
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

      <div className="mt-10 flex flex-col gap-2">
        {blocks.map((block) => (
          <Reveal key={block[0].index}>
            <div className="grid grid-cols-3 gap-2">
              {block.map(({ index, className }) => (
                <button
                  key={images[index]}
                  type="button"
                  onClick={() => open(index)}
                  aria-label={`Perbesar ${altText(index)}`}
                  className={`relative cursor-pointer overflow-hidden rounded-xl bg-black/40 ${className}`}
                >
                  <Image
                    src={images[index]}
                    alt={altText(index)}
                    fill
                    sizes="(min-width: 1025px) 450px, 90vw"
                    className="object-cover object-[50%_60%] transition-transform duration-700 hover:scale-105"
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
          <Image src={images[active]} alt={altText(active)} fill sizes="100vw" className="object-contain" />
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

"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { Reveal, headingClass } from "./ui";

const chapters = weddingV3.loveStory;
const arrowClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 transition-opacity disabled:cursor-default disabled:opacity-30";

export function LoveStoryV3() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 0) setActive(Math.round((track.scrollLeft / maxScroll) * (chapters.length - 1)));
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: (maxScroll * index) / (chapters.length - 1), behavior: "smooth" });
  }

  return (
    <section
      id="story"
      className="flex h-dvh flex-col px-6 pt-20 pb-6 [@media(max-height:620px)]:pt-16 [@media(max-height:620px)]:pb-3"
    >
      <Reveal className="text-center">
        <h2 className={`${headingClass} [@media(max-height:620px)]:text-3xl`}>{copyV3.story.title}</h2>
      </Reveal>

      <Reveal className="mt-4 flex min-h-0 flex-1 flex-col">
        <ul
          ref={trackRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label={copyV3.story.title}
          className="no-scrollbar -mx-6 flex min-h-0 flex-1 snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6"
        >
          {chapters.map((chapter) => (
            <li
              key={chapter.title}
              className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/20 bg-black/45"
            >
              <div className="relative min-h-24 flex-1">
                <Image
                  src={chapter.photo}
                  alt={chapter.title}
                  fill
                  sizes="(min-width: 1025px) 400px, 86vw"
                  className="object-cover"
                  style={{ objectPosition: `50% ${chapter.focusY}` }}
                />
              </div>
              <div className="min-h-0 overflow-y-auto px-4 pt-3 pb-4">
                <h3 className="font-(family-name:--font-v3-display) text-2xl">{chapter.title}</h3>
                <p className="mt-1 text-xs text-white/80 italic">{chapter.period}</p>
                <p className="mt-2 text-[13px] leading-5 [@media(max-height:620px)]:text-xs [@media(min-height:800px)]:text-sm [@media(min-height:800px)]:leading-6">
                  {chapter.body}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex shrink-0 items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Kisah sebelumnya"
            className={arrowClass}
          >
            ←
          </button>
          <span className="text-sm tabular-nums" aria-live="polite">
            {active + 1} / {chapters.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === chapters.length - 1}
            aria-label="Kisah berikutnya"
            className={arrowClass}
          >
            →
          </button>
        </div>
      </Reveal>
    </section>
  );
}

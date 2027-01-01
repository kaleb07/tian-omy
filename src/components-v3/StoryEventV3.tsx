"use client";

import Image from "next/image";
import { coupleNames, weddingDate, weddingV3, type EventV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { useCountdown } from "@/lib/useCountdown";
import { PinnedPhoto, Reveal, headingClass, outlineButtonClass } from "./ui";

function calendarStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function calendarUrl() {
  const first = weddingV3.events[0];
  const last = weddingV3.events[weddingV3.events.length - 1];
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: copyV3.meta.title,
    dates: `${calendarStamp(first.startISO)}/${calendarStamp(last.endISO)}`,
    details: weddingV3.events
      .map((event) => `${event.label}: ${event.timeLabel}, ${event.venueName}`)
      .join("\n"),
    location: `${first.venueName}, ${first.venueAddress}`,
  })}`;
}

function Countdown() {
  const time = useCountdown(weddingDate.iso);
  const { units } = copyV3.event;
  return (
    <div className="mt-8 grid w-full max-w-xs grid-cols-4" role="timer">
      {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
        <div key={unit} className="flex flex-col items-center gap-1">
          <span className="text-4xl font-extralight tabular-nums" suppressHydrationWarning>
            {String(time[unit]).padStart(2, "0")}
          </span>
          <span className="text-[11px] tracking-wider uppercase">{units[unit]}</span>
        </div>
      ))}
    </div>
  );
}

function EventBlock({ event }: { event: EventV3 }) {
  return (
    <Reveal className="flex flex-col items-center">
      <h3 className={headingClass}>{event.label}</h3>
      <p className="mt-2 text-lg font-light tabular-nums">{event.timeLabel}</p>
      <p className="mt-4 text-sm font-semibold">{event.venueName}</p>
      <p className="mt-1 max-w-xs text-sm leading-5">{event.venueAddress}</p>
      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copyV3.event.mapButton}: ${event.venueName}`}
        className={`mt-5 ${outlineButtonClass}`}
      >
        {copyV3.event.mapButton}
      </a>
    </Reveal>
  );
}

export function StoryEventV3() {
  return (
    <div className="relative isolate">
      <PinnedPhoto src={weddingV3.photos.story} overlay="bg-black/65" />

      <section id="story" className="px-6 pt-28 pb-20">
        <Reveal className="mx-auto grid max-w-72 grid-cols-2 gap-2.5">
          {weddingV3.photos.storyPair.map((src) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={src} alt="" fill sizes="160px" className="object-cover" />
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-6 text-center">
          <p className="text-sm font-medium">{weddingV3.hashtag}</p>
          <h2 className={`mt-4 ${headingClass}`}>{copyV3.story.title}</h2>
        </Reveal>
        <div className="mt-10 flex flex-col gap-7">
          {weddingV3.loveStory.map((chapter) => (
            <Reveal key={chapter.title}>
              <h3 className="font-semibold">{chapter.title}</h3>
              <p className="mt-1.5 text-sm leading-6">{chapter.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/80" />
          <p className="font-(family-name:--font-v3-display) text-xl">{coupleNames}</p>
        </div>
      </section>

      <section id="event" className="flex flex-col items-center gap-16 px-6 pt-16 pb-28 text-center">
        <Reveal className="flex w-full flex-col items-center">
          <h2 className={headingClass}>{copyV3.event.title}</h2>
          <p className="mt-3 text-sm">{weddingDate.long}</p>
          <Countdown />
          <a
            href={calendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 ${outlineButtonClass}`}
          >
            {copyV3.event.calendarButton}
          </a>
        </Reveal>
        {weddingV3.events.map((event) => (
          <EventBlock key={event.label} event={event} />
        ))}
      </section>
    </div>
  );
}

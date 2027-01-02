"use client";

import { coupleNames, weddingDate, weddingV3, type EventV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { useCountdown } from "@/lib/useCountdown";
import { LoveStoryV3 } from "./LoveStoryV3";
import { PinnedSlideshow, Reveal, headingClass, outlineButtonClass } from "./ui";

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
    location: [first.venueName, first.venueAddress].filter(Boolean).join(", "),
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
      {event.venueAddress && <p className="mt-1 max-w-xs text-sm leading-5">{event.venueAddress}</p>}
      {event.mapsUrl && (
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${copyV3.event.mapButton}: ${event.venueName}`}
          className={`mt-5 ${outlineButtonClass}`}
        >
          {copyV3.event.mapButton}
        </a>
      )}
    </Reveal>
  );
}

export function StoryEventV3() {
  return (
    <div className="relative isolate">
      <PinnedSlideshow photos={weddingV3.photos.slideshow} overlay="bg-black/65" />

      <LoveStoryV3 />

      <div className="flex items-center gap-3 px-6 pt-10">
        <div className="h-px flex-1 bg-white/80" />
        <p className="font-(family-name:--font-v3-display) text-xl">{coupleNames}</p>
      </div>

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

"use client";

import { useEffect, useState, type FormEvent } from "react";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { PinnedSlideshow, Reveal, headingClass, outlineButtonClass } from "./ui";

type Attendance = "Yes" | "No";
type Wish = { name: string; message: string; attendance?: string; timeAgo: string };
type WishesStatus = "loading" | "ready" | "error" | "notConfigured";

const PAGE_SIZE = 5;
const fieldClass =
  "mt-2 w-full rounded-lg border border-white/50 bg-white/20 px-3 py-2.5 text-base text-white outline-none focus:border-white focus:bg-white/30";

function timeAgo(timestamp?: string) {
  const time = timestamp ? new Date(timestamp).getTime() : NaN;
  if (Number.isNaN(time)) return "";
  const minutes = Math.round((time - Date.now()) / 60_000);
  const format = new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" });
  if (Math.abs(minutes) < 60) return format.format(minutes, "minute");
  if (Math.abs(minutes) < 1440) return format.format(Math.round(minutes / 60), "hour");
  return format.format(Math.round(minutes / 1440), "day");
}

// Lingkaran bergerigi 12 sudut, seperti lencana verifikasi.
const BADGE_POINTS = Array.from({ length: 24 }, (_, i) => {
  const radius = i % 2 === 0 ? 11 : 9;
  const angle = (i * Math.PI) / 12;
  return `${(12 + radius * Math.sin(angle)).toFixed(2)},${(12 - radius * Math.cos(angle)).toFixed(2)}`;
}).join(" ");

function AttendanceBadge({ attendance }: { attendance?: string }) {
  if (attendance !== "Yes" && attendance !== "No") return null;
  const attending = attendance === "Yes";
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={attending ? copyV3.rsvp.yes : copyV3.rsvp.no}
      className={`ml-1.5 inline-block size-4.5 align-[-0.25em] ${attending ? "text-green-600" : "text-red-600"}`}
    >
      <polygon points={BADGE_POINTS} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d={attending ? "m7.5 12.5 3 3 6-6.5" : "m8.5 8.5 7 7m0-7-7 7"}
        fill="none"
        stroke="white"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RsvpForm({ guestName, onSent }: { guestName: string; onSent: () => void }) {
  const copy = copyV3.rsvp;
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState("");
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!attendance) {
      setError(copy.attendanceRequired);
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          message: message.trim(),
          attendance,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setError(response.status === 503 ? copy.notConfigured : copy.error);
        setStatus("idle");
        return;
      }
      setStatus("sent");
      onSent();
    } catch {
      setError(copy.error);
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-white/80 bg-black/20 px-6 py-8 text-center text-sm leading-6">
        <p>{copy.success}</p>
        <button
          type="button"
          onClick={() => {
            setMessage("");
            setAttendance(null);
            setStatus("idle");
          }}
          className={`mt-5 ${outlineButtonClass}`}
        >
          {copy.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
      <label>
        {copy.name}
        <input
          required
          pattern=".*\S.*"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={fieldClass}
        />
      </label>
      <label>
        {copy.message}
        <textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} className={fieldClass} />
      </label>
      <fieldset>
        <legend>{copy.attendance}</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(
            [
              ["Yes", copy.yes],
              ["No", copy.no],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={attendance === value}
              onClick={() => {
                setAttendance(value);
                setError("");
              }}
              className={`min-h-11 cursor-pointer rounded-lg border border-white/80 transition-colors ${
                attendance === value ? "bg-white text-[#242424]" : "bg-black/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="rounded-lg bg-black/50 px-3 py-2">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className={`cursor-pointer ${outlineButtonClass}`}>
        {status === "sending" ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}

/** Tiga halaman di sekitar halaman aktif, ditambah halaman pertama dan terakhir; null berarti "...". */
function visiblePages(page: number, pageCount: number) {
  const start = Math.max(0, Math.min(page - 1, pageCount - 3));
  const end = Math.min(start + 3, pageCount);
  const pages: (number | null)[] = Array.from({ length: end - start }, (_, i) => start + i);
  if (start > 1) pages.unshift(null);
  if (start > 0) pages.unshift(0);
  if (end < pageCount - 1) pages.push(null);
  if (end < pageCount) pages.push(pageCount - 1);
  return pages;
}

function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  const buttonClass = "min-h-11 min-w-5 cursor-pointer min-[390px]:min-w-6 disabled:cursor-default disabled:opacity-40";
  return (
    <nav aria-label="Halaman ucapan" className="mt-5 flex items-center justify-center gap-1 text-xs whitespace-nowrap tabular-nums min-[390px]:text-sm">
      <button type="button" disabled={page === 0} onClick={() => onChange(page - 1)} className={`mr-1 ${buttonClass}`}>
        {copyV3.wishes.previous}
      </button>
      {visiblePages(page, pageCount).map((item, index) =>
        item === null ? (
          <span key={`gap-${index}`} className="text-white/70">
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-label={`Halaman ${item + 1}`}
            aria-current={item === page ? "page" : undefined}
            className={`${buttonClass} ${item === page ? "font-bold underline underline-offset-4" : "text-white/75"}`}
          >
            {item + 1}
          </button>
        ),
      )}
      <button
        type="button"
        disabled={page === pageCount - 1}
        onClick={() => onChange(page + 1)}
        className={`ml-1 ${buttonClass}`}
      >
        {copyV3.wishes.next}
      </button>
    </nav>
  );
}

function Wishes({ refreshKey }: { refreshKey: number }) {
  const copy = copyV3.wishes;
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [status, setStatus] = useState<WishesStatus>("loading");
  const [page, setPage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/messages", { cache: "no-store" });
        const data = await response.json().catch(() => null);
        if (cancelled) return;
        if (!response.ok || !data?.ok) {
          setStatus(response.status === 503 ? "notConfigured" : "error");
          return;
        }
        setWishes(
          (data.messages as (Wish & { timestamp?: string })[]).map((wish) => ({
            ...wish,
            timeAgo: timeAgo(wish.timestamp),
          })),
        );
        setPage(0);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  if (status !== "ready" || wishes.length === 0) {
    const text = status === "ready" ? copy.empty : copy[status];
    return <p className="mt-10 text-center text-sm text-white/85">{text}</p>;
  }

  const pageCount = Math.ceil(wishes.length / PAGE_SIZE);
  return (
    <div className="mt-10">
      <ul className="flex flex-col gap-4">
        {wishes.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((wish, index) => (
          <li key={page * PAGE_SIZE + index} className="rounded-2xl border border-white/80 bg-black/20 px-4 py-3">
            <p className="text-sm font-semibold break-words">
              {wish.name}
              <AttendanceBadge attendance={wish.attendance} />
            </p>
            <p className="mt-1 text-sm leading-6 break-words whitespace-pre-line">{wish.message}</p>
            {wish.timeAgo && <p className="mt-1 text-xs text-white/75">{wish.timeAgo}</p>}
          </li>
        ))}
      </ul>
      {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onChange={setPage} />}
    </div>
  );
}

export function RsvpWishesV3({ guestName }: { guestName: string }) {
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <section id="rsvp" className="relative isolate min-h-svh px-6 py-28">
      <PinnedSlideshow photos={weddingV3.photos.slideshow} overlay="bg-black/60" />
      <Reveal className="mb-8 text-center">
        <h2 className={headingClass}>{copyV3.rsvp.title}</h2>
        <p className="mx-auto mt-4 max-w-xs text-sm leading-6">{copyV3.rsvp.subtitle}</p>
      </Reveal>
      <RsvpForm guestName={guestName} onSent={() => setRefreshKey((key) => key + 1)} />
      <Wishes refreshKey={refreshKey} />
    </section>
  );
}

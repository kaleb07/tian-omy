"use client";

import { useEffect, useState, type FormEvent } from "react";
import { weddingConfig } from "@/lib/config";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { PinnedPhoto, Reveal, headingClass, outlineButtonClass } from "./ui";

type Attendance = "Yes" | "No";
type Wish = { name: string; message: string; attendance?: string; timeAgo: string };
type WishesStatus = "loading" | "ready" | "error" | "notConfigured";

const PAGE_SIZE = 5;
const MAX_GUESTS = 5;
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

function RsvpForm({ guestName, onSent }: { guestName: string; onSent: () => void }) {
  const copy = copyV3.rsvp;
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState("");
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [guestCount, setGuestCount] = useState(1);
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
      const response = await fetch(weddingConfig.rsvpApiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          message: message.trim(),
          attendance,
          guestCount: attendance === "Yes" ? guestCount : undefined,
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
            setGuestCount(1);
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
      {attendance === "Yes" && (
        <label>
          {copy.guestCount}
          <select
            value={guestCount}
            onChange={(event) => setGuestCount(Number(event.target.value))}
            className={`${fieldClass} *:text-black`}
          >
            {Array.from({ length: MAX_GUESTS }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
      )}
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

function Wishes({ refreshKey }: { refreshKey: number }) {
  const copy = copyV3.wishes;
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [status, setStatus] = useState<WishesStatus>("loading");
  const [page, setPage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch(weddingConfig.messagesApiPath, { cache: "no-store" });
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
              {wish.attendance === "Yes" && (
                <span className="ml-2 text-xs font-normal text-white/80">✓ {copyV3.rsvp.yes}</span>
              )}
            </p>
            <p className="mt-1 text-sm leading-6 break-words whitespace-pre-line">{wish.message}</p>
            {wish.timeAgo && <p className="mt-1 text-xs text-white/75">{wish.timeAgo}</p>}
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
        <div className="mt-5 flex items-center justify-between text-xs">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="min-h-11 cursor-pointer disabled:opacity-40"
          >
            {copy.previous}
          </button>
          <span className="tabular-nums">
            {page + 1} / {pageCount}
          </span>
          <button
            type="button"
            disabled={page === pageCount - 1}
            onClick={() => setPage(page + 1)}
            className="min-h-11 cursor-pointer disabled:opacity-40"
          >
            {copy.next}
          </button>
        </div>
      )}
    </div>
  );
}

export function RsvpWishesV3({ guestName }: { guestName: string }) {
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <section id="rsvp" className="relative isolate min-h-svh px-6 py-28">
      <PinnedPhoto src={weddingV3.photos.rsvp} overlay="bg-black/60" />
      <Reveal className="mb-8 text-center">
        <h2 className={headingClass}>{copyV3.rsvp.title}</h2>
        <p className="mx-auto mt-4 max-w-xs text-sm leading-6">{copyV3.rsvp.subtitle}</p>
      </Reveal>
      <RsvpForm guestName={guestName} onSent={() => setRefreshKey((key) => key + 1)} />
      <Wishes refreshKey={refreshKey} />
    </section>
  );
}

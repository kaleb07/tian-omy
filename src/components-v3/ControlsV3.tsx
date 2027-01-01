"use client";

import { useRef } from "react";
import { copyV3 } from "@/lib/copy-v3";

const roundButtonClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-neutral-600/60 text-white backdrop-blur-md transition-colors hover:bg-neutral-500/80";

function MenuV3() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Buka menu"
        className="fixed top-5 right-5 z-40 flex h-11 w-24 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-neutral-600/60 backdrop-blur-md transition-colors hover:bg-neutral-500/80"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
          <path d="M4 7h12M7 12h13M4 17h12" />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu undangan"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-none bg-[#242424]/95 text-white backdrop-blur-lg min-[1025px]:w-125"
      >
        <nav className="flex min-h-full flex-col items-center justify-center gap-3 py-16">
          {copyV3.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="px-4 py-2 font-(family-name:--font-v3-display) text-2xl uppercase"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={close}
          aria-label="Tutup menu"
          className="absolute top-5 right-5 size-11 cursor-pointer text-3xl leading-none"
        >
          ×
        </button>
      </dialog>
    </>
  );
}

function toggleFullscreen() {
  const change = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
  change.catch(() => {});
}

/** Hanya dirender setelah undangan dibuka, jadi aman membaca `document`. */
export function ControlsV3({ isPlaying, onToggleMusic }: { isPlaying: boolean; onToggleMusic: () => void }) {
  return (
    <>
      <MenuV3 />
      <div className="fixed right-5 bottom-7 z-40 flex flex-col gap-2">
        {/* Safari di iPhone tidak mendukung layar penuh */}
        {document.fullscreenEnabled && (
          <button type="button" onClick={toggleFullscreen} aria-label="Layar penuh" className={roundButtonClass}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
              <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
            </svg>
          </button>
        )}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
          className={roundButtonClass}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" strokeLinejoin="round" />
            <path d={isPlaying ? "M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" : "m17 9 5 6m0-6-5 6"} strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </>
  );
}

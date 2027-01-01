"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { ControlsV3 } from "./ControlsV3";
import { CoupleV3 } from "./CoupleV3";
import { CoverV3 } from "./CoverV3";
import { GalleryV3 } from "./GalleryV3";
import { ClosingV3, GiftV3 } from "./GiftClosingV3";
import { HeroV3 } from "./HeroV3";
import { RsvpWishesV3 } from "./RsvpWishesV3";
import { StoryEventV3 } from "./StoryEventV3";
import { bodyFont, displayFont } from "./fonts";

export function InvitationAppV3() {
  const guestName = useSearchParams().get("to")?.trim() ?? "";
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  // Musik berhenti sementara saat tab tersembunyi atau video galeri diputar,
  // tanpa mengubah pilihan tamu (musicOn).
  const videoPlayingRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    function syncWithVisibility() {
      if (document.hidden) audioRef.current?.pause();
      else if (musicOn && !videoPlayingRef.current) audioRef.current?.play().catch(() => {});
    }
    document.addEventListener("visibilitychange", syncWithVisibility);
    return () => document.removeEventListener("visibilitychange", syncWithVisibility);
  }, [musicOn]);

  function playMusic() {
    audioRef.current
      ?.play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
  }

  function handleOpen() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpened(true);
    playMusic();
  }

  function toggleMusic() {
    if (musicOn) {
      audioRef.current?.pause();
      setMusicOn(false);
    } else {
      playMusic();
    }
  }

  return (
    <div
      className={`${displayFont.variable} ${bodyFont.variable} bg-[#242424] font-(family-name:--font-v3-body) text-white`}
    >
      <audio ref={audioRef} src={weddingV3.music} loop preload="auto" />

      <div className="fixed inset-y-0 left-0 right-125 hidden min-[1025px]:block" aria-hidden="true">
        <Image src={weddingV3.photos.cover} alt="" fill sizes="(min-width: 1025px) 75vw, 1px" className="object-cover" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <CoverV3 guestName={guestName || copyV3.cover.defaultGuest} opened={opened} onOpen={handleOpen} />
      {opened && <ControlsV3 isPlaying={musicOn} onToggleMusic={toggleMusic} />}

      <main inert={!opened} className="relative w-full min-[1025px]:ml-auto min-[1025px]:w-125">
        <HeroV3 />
        <CoupleV3 />
        <StoryEventV3 />
        <GalleryV3
          onVideoPlay={() => {
            videoPlayingRef.current = true;
            audioRef.current?.pause();
          }}
          onVideoStop={() => {
            videoPlayingRef.current = false;
            if (musicOn && !document.hidden) audioRef.current?.play().catch(() => {});
          }}
        />
        <RsvpWishesV3 guestName={guestName} />
        <GiftV3 />
        <ClosingV3 />
      </main>
    </div>
  );
}

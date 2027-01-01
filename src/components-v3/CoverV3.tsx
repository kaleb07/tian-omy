import Image from "next/image";
import { coupleNames, weddingDate, weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { PHOTO_SIZES, outlineButtonClass } from "./ui";

export function DateLine() {
  return (
    <p className="flex w-full justify-around text-sm font-medium tracking-[0.25em]">
      <span>{weddingDate.dayMonth}</span>
      <span>{weddingDate.year}</span>
    </p>
  );
}

export function CoverV3({
  guestName,
  opened,
  onOpen,
}: {
  guestName: string;
  opened: boolean;
  onOpen: () => void;
}) {
  return (
    <header
      inert={opened}
      className={`fixed inset-y-0 right-0 z-50 w-full overflow-hidden bg-[#242424] transition-[translate,visibility] duration-1000 ease-in-out motion-reduce:duration-0 min-[1025px]:w-125 ${
        opened ? "invisible -translate-y-full" : "visible translate-y-0"
      }`}
    >
      <Image
        src={weddingV3.photos.cover}
        alt=""
        fill
        priority
        sizes={PHOTO_SIZES}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/20 to-black/75" />

      <div className="relative flex h-svh flex-col items-center justify-between overflow-y-auto px-8 py-11 text-center">
        <div className="flex w-full flex-col items-center">
          <DateLine />
          <p className="mt-12 text-xs font-medium tracking-[0.3em] uppercase">{copyV3.cover.kicker}</p>
          <h1 className="mt-4 font-(family-name:--font-v3-display) text-4xl leading-tight text-balance">
            {coupleNames}
          </h1>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-xs tracking-[0.2em] uppercase">{copyV3.cover.to}</p>
          <p className="mt-2 font-(family-name:--font-v3-display) text-2xl break-words">{guestName}</p>
          <p className="mt-3 max-w-xs text-xs leading-5">{copyV3.cover.invitation}</p>
          <button type="button" onClick={onOpen} className={`mt-6 ${outlineButtonClass}`}>
            {copyV3.cover.openButton}
          </button>
        </div>
      </div>
    </header>
  );
}

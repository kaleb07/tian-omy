import { coupleNames, weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { DateLine } from "./CoverV3";
import { FittedPhoto, PHOTO_SIZES, Reveal } from "./ui";

export function HeroV3() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col items-center justify-between px-8 pt-24 pb-28 text-center"
    >
      <FittedPhoto
        priority
        src={weddingV3.photos.hero}
        sizes={PHOTO_SIZES}
        overlay="bg-linear-to-b from-black/55 via-black/25 to-black/75"
      />
      <Reveal className="flex w-full flex-col items-center">
        <DateLine />
        <p className="mt-12 text-xs font-medium tracking-[0.3em] uppercase">{copyV3.cover.kicker}</p>
        <h2 className="mt-4 font-(family-name:--font-v3-display) text-4xl leading-tight text-balance">
          {coupleNames}
        </h2>
      </Reveal>
      <Reveal className="max-w-xs text-xs leading-5">
        <p>{copyV3.hero.quote}</p>
        <p className="mt-2 font-semibold uppercase">{copyV3.hero.source}</p>
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import { weddingV3, type PersonV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { PHOTO_SIZES, Reveal } from "./ui";

function Portrait({ person, role, childOf }: { person: PersonV3; role: string; childOf: string }) {
  return (
    <article className="relative isolate flex min-h-svh flex-col justify-end px-6 pt-24 pb-12">
      <Image
        src={person.photo}
        alt={`Foto ${person.fullName}`}
        fill
        sizes={PHOTO_SIZES}
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/35 via-55% to-transparent" />
      {/* pr-16: sisakan ruang untuk tombol melayang di kanan bawah */}
      <Reveal className="pr-16">
        <p className="text-xs font-semibold tracking-[0.15em] uppercase">{role}</p>
        <h3 className="mt-2 font-(family-name:--font-v3-display) text-4xl leading-tight text-balance">
          {person.fullName}
        </h3>
        <div className="my-4 h-px w-10 bg-white" />
        <p className="text-xs font-semibold uppercase">{childOf}</p>
        <p className="mt-2 text-sm leading-5">
          {person.parents.map((parent) => (
            <span key={parent} className="block">
              {parent}
            </span>
          ))}
        </p>
        <a
          href={`https://www.instagram.com/${person.instagram}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${person.fullName}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/80 px-4 text-xs transition-colors hover:bg-white hover:text-[#242424]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.5 6.5h.01" strokeLinecap="round" />
          </svg>
          {person.instagram}
        </a>
      </Reveal>
    </article>
  );
}

export function CoupleV3() {
  return (
    <section id="couple">
      <Portrait person={weddingV3.groom} role={copyV3.couple.groom} childOf={copyV3.couple.sonOf} />
      <Portrait person={weddingV3.bride} role={copyV3.couple.bride} childOf={copyV3.couple.daughterOf} />
    </section>
  );
}

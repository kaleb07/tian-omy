"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const PHOTO_SIZES = "(min-width: 1025px) 500px, 100vw";

export const headingClass = "font-(family-name:--font-v3-display) text-4xl leading-tight uppercase";

export const outlineButtonClass =
  "inline-flex min-h-11 items-center justify-center rounded-xl border border-white/80 px-5 text-xs tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#242424] disabled:opacity-50";

/** Muncul perlahan sekali saat pertama kali terlihat. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,translate] duration-1000 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const SLIDE_SECONDS = 6;
const FADE_SECONDS = 1.5;

/**
 * Tiga foto latar yang muncul bergantian sambil membesar perlahan, dan diam di layar
 * selama konten section-nya bergulir. Waktunya terikat dengan keyframes
 * `slideshow-zoom-in` di globals.css, yang dihitung untuk tepat 3 foto.
 */
export function PinnedSlideshow({ photos, overlay }: { photos: [string, string, string]; overlay: string }) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <div className="sticky top-0 h-lvh max-h-full overflow-hidden">
        {photos.map((src, index) => (
          <div
            key={src}
            className="absolute inset-0 motion-reduce:animate-none!"
            style={{
              // Tanpa animasi (reduced motion), hanya foto pertama yang terlihat.
              opacity: index === 0 ? 1 : 0,
              animation: `slideshow-zoom-in ${SLIDE_SECONDS * photos.length}s linear ${
                index * SLIDE_SECONDS - FADE_SECONDS
              }s infinite backwards`,
            }}
          >
            <Image src={src} alt="" fill sizes={PHOTO_SIZES} className="object-cover" />
          </div>
        ))}
        <div className={`absolute inset-0 ${overlay}`} />
      </div>
    </div>
  );
}

/**
 * Foto tegak (2:3) yang memenuhi area induknya tanpa memotong sisi kiri dan kanan.
 * Area lebih ramping dari foto: foto utuh menempel di bawah, lalu tepi atasnya (dinding polos)
 * diregangkan untuk mengisi sisanya. Area lebih lebar: foto memenuhi area seperti biasa.
 */
export function FittedPhoto({
  src,
  sizes,
  overlay,
  priority = false,
}: {
  src: string;
  sizes: string;
  overlay: string;
  priority?: boolean;
}) {
  const wallExtension = src.replace(
    "/image/upload/",
    "/image/upload/c_crop,g_north,h_0.05,w_1.0/c_scale,w_400/e_blur:600,f_auto,q_auto/",
  );
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden @container-[size]" aria-hidden="true">
      <div
        className="absolute inset-0 bg-size-[100%_100%]"
        style={{ backgroundImage: `url("${wallExtension}")` }}
      />
      <div className="absolute inset-x-0 bottom-0 aspect-2/3 mask-[linear-gradient(transparent,black_15%)] [@container(min-aspect-ratio:2/3)]:top-0 [@container(min-aspect-ratio:2/3)]:aspect-auto [@container(min-aspect-ratio:2/3)]:mask-none">
        <Image src={src} alt="" fill priority={priority} sizes={sizes} className="object-cover object-[50%_20%]" />
      </div>
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}

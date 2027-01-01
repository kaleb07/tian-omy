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

/** Foto latar yang diam di layar selama konten section-nya bergulir. */
export function PinnedPhoto({
  src,
  overlay = "bg-black/50",
  priority = false,
}: {
  src: string;
  overlay?: string;
  priority?: boolean;
}) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <div className="sticky top-0 h-lvh max-h-full overflow-hidden">
        <Image src={src} alt="" fill priority={priority} sizes={PHOTO_SIZES} className="object-cover" />
        <div className={`absolute inset-0 ${overlay}`} />
      </div>
    </div>
  );
}

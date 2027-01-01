"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { coupleNames, weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";
import { FittedPhoto, PHOTO_SIZES, Reveal, headingClass } from "./ui";

function CopyIconButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard tidak tersedia (misalnya bukan HTTPS); nomor tetap bisa disalin manual.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Salin ${label}`}
      className="flex min-h-11 min-w-16 shrink-0 cursor-pointer items-center justify-end text-xs"
    >
      <span aria-live="polite">{copied ? "Tersalin" : ""}</span>
      {!copied && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5" aria-hidden="true">
          <rect x="8" y="3" width="12" height="14" rx="2" />
          <path d="M16 17v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2" />
        </svg>
      )}
    </button>
  );
}

function GiftRow({ icon, title, value, label }: { icon: ReactNode; title: string; value: string; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white text-[#242424]">
        {icon}
      </div>
      <div className="min-w-0 flex-1 text-sm leading-5">
        <p className="font-semibold">{title}</p>
        <p className="break-words">{value}</p>
      </div>
      <CopyIconButton value={value} label={label} />
    </li>
  );
}

export function GiftV3() {
  return (
    <section id="gift" className="bg-[#242424] pt-24">
      <div className="px-6 pb-20">
        <Reveal className="text-center">
          <h2 className={headingClass}>{copyV3.gift.title}</h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/85">{copyV3.gift.subtitle}</p>
        </Reveal>
        <Reveal className="mt-10">
          <ul className="flex flex-col gap-5">
            {weddingV3.accounts.map((account) => (
              <GiftRow
                key={account.bank}
                icon={
                  account.logo ? (
                    <Image src={account.logo} alt={account.bank} fill unoptimized className="object-contain p-1" />
                  ) : (
                    <span className="text-[10px] font-bold">{account.bank}</span>
                  )
                }
                title={account.accountHolder}
                value={account.accountNumber}
                label={`nomor rekening ${account.bank}`}
              />
            ))}
            {weddingV3.giftAddress && (
              <GiftRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6" aria-hidden="true">
                    <path d="M4 12h16v9H4zM3 8h18v4H3zM12 8v13M12 8C9 8 7 7 7 5s3.5-2 5 3c1.5-5 5-5 5-3s-2 3-5 3Z" />
                  </svg>
                }
                title={copyV3.gift.address}
                value={weddingV3.giftAddress}
                label="alamat kirim kado"
              />
            )}
          </ul>
        </Reveal>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-t-[2.5rem]">
        <Image src={weddingV3.photos.gift} alt="" fill sizes={PHOTO_SIZES} className="object-cover" />
      </div>
    </section>
  );
}

export function ClosingV3() {
  return (
    <footer className="relative isolate min-h-svh px-8 pt-24 pb-28 text-center">
      <FittedPhoto
        src={weddingV3.photos.closing}
        sizes={PHOTO_SIZES}
        overlay="bg-linear-to-b from-black/70 via-black/30 to-black/70"
      />
      <Reveal>
        <h2 className={headingClass}>{copyV3.closing.title}</h2>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-6">{copyV3.closing.body}</p>
        <p className="mt-6 font-(family-name:--font-v3-display) text-2xl">{coupleNames}</p>
      </Reveal>
      <div className="absolute inset-x-0 bottom-0 flex justify-center bg-ivory px-2 py-1">
        <div className="relative h-4.5 w-16">
          <Image
            src="/image/logo/logo-public.png"
            alt="Kalit Wedding Org"
            fill
            unoptimized
            className="object-contain"
          />
        </div>
      </div>
    </footer>
  );
}

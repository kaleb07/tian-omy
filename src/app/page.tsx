import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { InvitationAppV3 } from "@/components-v3/InvitationAppV3";
import { weddingV3 } from "@/lib/config-v3";
import { copyV3 } from "@/lib/copy-v3";

const { title, description } = copyV3.meta;
const ogImage = { url: weddingV3.photos.share, width: 1200, height: 630, type: "image/jpeg", alt: title };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "id_ID", siteName: title, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export const viewport: Viewport = { themeColor: "#242424" };

export default function Home() {
  return (
    <Suspense fallback={null}>
      <InvitationAppV3 />
    </Suspense>
  );
}

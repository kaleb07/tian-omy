import { weddingConfig } from "./config";

export type PersonV3 = {
  name: string;
  fullName: string;
  parents: string[];
  instagram: string;
  photo: string;
};

export type EventV3 = {
  label: string;
  startISO: string;
  endISO: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
};

export type GiftAccountV3 = {
  bank: string;
  accountNumber: string;
  accountHolder: string;
  logo: string;
};

// TODO: SEMUA nilai di file ini masih contoh. Ganti dengan data mempelai sesungguhnya.
// Foto, video, dan musik sementara meminjam aset dari undangan sebelumnya (config.ts).
export const weddingV3 = {
  groom: {
    name: "Nama Pria",
    fullName: "Nama Lengkap Mempelai Pria",
    parents: ["Bapak Nama Ayah", "& Ibu Nama Ibu"],
    instagram: "username_pria",
    photo: weddingConfig.groom.photo,
  } satisfies PersonV3,
  bride: {
    name: "Chika",
    fullName: "Nama Lengkap Mempelai Wanita",
    parents: ["Bapak Nama Ayah", "& Ibu Nama Ibu"],
    instagram: "username_wanita",
    photo: weddingConfig.bride.photo,
  } satisfies PersonV3,
  hashtag: "#HashtagKalian",

  // Semua tulisan tanggal dan hitung mundur diturunkan dari startISO acara pertama.
  events: [
    {
      label: "Pemberkatan",
      startISO: "2027-12-18T10:00:00+07:00",
      endISO: "2027-12-18T12:00:00+07:00",
      timeLabel: "10.00 – 12.00 WIB",
      venueName: "Nama Gereja",
      venueAddress: "Alamat lengkap gereja, kecamatan, kota, provinsi",
      mapsUrl: "https://maps.google.com",
    },
    {
      label: "Resepsi",
      startISO: "2027-12-18T12:00:00+07:00",
      endISO: "2027-12-18T16:00:00+07:00",
      timeLabel: "12.00 WIB – Selesai",
      venueName: "Nama Gedung",
      venueAddress: "Alamat lengkap gedung, kecamatan, kota, provinsi",
      mapsUrl: "https://maps.google.com",
    },
  ] satisfies EventV3[],

  photos: {
    cover: weddingConfig.coverPhoto,
    hero: weddingConfig.heroImages[0],
    story: weddingConfig.backgroundImages[1],
    storyPair: [weddingConfig.gallery[0].src, weddingConfig.gallery[3].src],
    rsvp: weddingConfig.backgroundImages[3],
    gift: weddingConfig.gallery[5].src,
    closing: weddingConfig.footerPhoto,
  },

  loveStory: [
    {
      title: "Awal Bertemu",
      body: "Ceritakan di sini bagaimana kalian pertama kali bertemu dan saling mengenal.",
    },
    {
      title: "Menjalin Kasih",
      body: "Ceritakan di sini kapan hubungan kalian dimulai dan apa yang membuatnya berarti.",
    },
    {
      title: "Lamaran",
      body: "Ceritakan di sini momen ketika kalian memutuskan untuk melangkah lebih serius.",
    },
    {
      title: "Menuju Pernikahan",
      body: "Ceritakan di sini harapan kalian untuk kehidupan baru bersama.",
    },
  ],

  gallery: weddingConfig.gallery,
  galleryVideo: {
    src: weddingConfig.galleryVideo,
    poster: weddingConfig.galleryCover,
  },

  accounts: [
    {
      bank: "BCA",
      accountNumber: "0000000000",
      accountHolder: "Nama Pemilik Rekening",
      logo: "/image/bank/bca.png",
    },
    {
      bank: "BNI",
      accountNumber: "0000000000",
      accountHolder: "Nama Pemilik Rekening",
      logo: "/image/bank/BNI.jpg",
    },
  ] satisfies GiftAccountV3[],
  // Kosongkan ("") untuk menyembunyikan alamat kirim kado.
  giftAddress: "Alamat lengkap penerima kado, kecamatan, kota, provinsi, kode pos",

  music: "/audio/music2.mpeg",
};

export const coupleNames = `${weddingV3.groom.name} & ${weddingV3.bride.name}`;

const TIME_ZONE = "Asia/Jakarta";

function dateParts(iso: string) {
  const parts = new Intl.DateTimeFormat("id-ID", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { dayMonth: `${get("day")}/${get("month")}`, year: get("year") };
}

export const weddingDate = {
  iso: weddingV3.events[0].startISO,
  ...dateParts(weddingV3.events[0].startISO),
  long: new Intl.DateTimeFormat("id-ID", { timeZone: TIME_ZONE, dateStyle: "full" }).format(
    new Date(weddingV3.events[0].startISO),
  ),
};

export type PersonV3 = {
  name: string;
  fullName: string;
  parents: string[];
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
  /** Kosongkan bila belum ada berkas logonya; nama bank ditampilkan sebagai gantinya. */
  logo?: string;
};

export const weddingV3 = {
  groom: {
    name: "Jerry",
    fullName: "Jerry Chandra Sitinjak, S.E",
    parents: ["Bapak Rindu Sitinjak", "& Ibu Agustina Hutagaol"],
    photo: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798810861/groom.jpg",
  } satisfies PersonV3,
  bride: {
    name: "Siska",
    fullName: "Franciska Hutagaol, S.Kom",
    parents: ["Bapak Binsar Halomoan Hutagaol (†)", "& Ibu Mahmudah Simangunsong"],
    photo: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798810859/bride.jpg",
  } satisfies PersonV3,

  // Semua tulisan tanggal dan hitung mundur diturunkan dari startISO acara pertama.
  // endISO hanya dipakai untuk "Simpan Tanggal" (perkiraan, belum dikonfirmasi mempelai).
  // venueAddress dan mapsUrl boleh kosong (""); bagiannya otomatis disembunyikan.
  events: [
    {
      label: "Pemberkatan",
      startISO: "2027-01-16T09:00:00+07:00",
      endISO: "2027-01-16T11:00:00+07:00",
      timeLabel: "09.00 WIB",
      venueName: "Gereja Abraham Kopasus",
      venueAddress: "Taman Baru, Kec. Taktakan, Kota Serang, Banten 42162",
      mapsUrl: "https://maps.app.goo.gl/4mjycozepmiYbiMEA",
    },
    {
      label: "Resepsi",
      startISO: "2027-01-16T11:00:00+07:00",
      endISO: "2027-01-16T15:00:00+07:00",
      timeLabel: "11.00 WIB – Selesai",
      venueName: "Gedung Serbaguna Sirdomas",
      venueAddress: "Pelamunan, Kec. Kramatwatu, Kabupaten Serang, Banten 42616",
      mapsUrl: "https://maps.app.goo.gl/PKsuTtT2839as8W7A",
    },
  ] satisfies EventV3[],

  photos: {
    // Pratinjau link di WhatsApp dan media sosial: dipotong mendatar 1200x630 di sekitar wajah.
    share: "https://res.cloudinary.com/pexmn9ro/image/upload/c_crop,w_1.0,h_0.35,x_0,y_0.2/c_fill,w_1200,h_630/f_jpg,q_auto/v1798812555/galeri-7.jpg",
    cover: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812545/galeri-9.jpg",
    // Panel kiri di desktop setelah undangan dibuka.
    desktopPanel: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812555/galeri-7.jpg",
    hero: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812504/galeri-2.jpg",
    // Latar love story, acara, dan RSVP; muncul bergantian (harus tepat 3 foto).
    slideshow: [
      "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812504/galeri-2.jpg",
      "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812519/galeri-3.jpg",
      "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812522/galeri-1.jpg",
    ] satisfies [string, string, string],
    gift: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812509/galeri-5.jpg",
    closing: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812530/galeri-8.jpg",
  },

  // focusY: posisi vertikal potongan foto supaya wajah tetap terlihat di layar pendek.
  loveStory: [
    {
      title: "Awal Pertemuan",
      period: "Cilegon, masa kecil",
      photo: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812545/galeri-9.jpg",
      focusY: "28%",
      body: "Kisah kami berawal di Cilegon, saat kami masih anak-anak. Kala itu, kami belum mengenal arti cinta, apalagi menyangka bahwa kelak akan berjalan bersama. Ketika sang gadis kecil duduk di kelas 2 SD, ia dan keluarganya pulang kampung ke Toba. Jarak pun memisahkan, dan kami menjalani hidup masing-masing.",
    },
    {
      title: "Dipertemukan Kembali",
      period: "Toba, 2022",
      photo: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812550/galeri-10.jpg",
      focusY: "38%",
      body: "Bertahun-tahun berlalu, Tuhan mempertemukan kami kembali saat Jerry dan keluarga pulang kampung ke Toba. Dengan niat baik, kedua keluarga sengaja mendekatkan kami. Berawal dari perjodohan sederhana, kami pun sepakat untuk menjalaninya, saling mengenal kembali, hingga perlahan tumbuh rasa yang tak pernah kami duga.",
    },
    {
      title: "Menuju Selamanya",
      period: "2026 – 2027",
      photo: "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812540/galeri-4.jpg",
      focusY: "32%",
      body: "Setelah melewati waktu dan proses bersama, pada tahun 2026 kami memantapkan hati untuk berkomitmen. Dengan restu keluarga dan penyertaan Tuhan, kami akan mengikat janji suci pernikahan di tahun 2027.",
    },
  ],

  // Foto tegak 2:3.
  gallery: [
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812555/galeri-7.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812550/galeri-10.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812548/galeri-6.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812545/galeri-9.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812540/galeri-4.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812530/galeri-8.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812522/galeri-1.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812519/galeri-3.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812509/galeri-5.jpg",
    "https://res.cloudinary.com/pexmn9ro/image/upload/v1798812504/galeri-2.jpg",
  ],

  accounts: [
    {
      bank: "BCA",
      accountNumber: "0050720535",
      accountHolder: "Franciska Hutagaol",
      logo: "/image/bank/bca.png",
    },
    {
      bank: "Mandiri",
      accountNumber: "1240012227873",
      accountHolder: "Jerry Chandra",
      logo: "/image/bank/mandiri.png",
    },
  ] satisfies GiftAccountV3[],
  // Kosongkan ("") untuk menyembunyikan alamat kirim kado.
  giftAddress: "",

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

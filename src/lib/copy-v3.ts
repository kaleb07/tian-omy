import { coupleNames, weddingDate } from "./config-v3";

export const copyV3 = {
  meta: {
    title: `The Wedding of ${coupleNames}`,
    description: `${weddingDate.long}. Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di hari pernikahan kami.`,
  },
  cover: {
    kicker: "The Wedding Of",
    to: "Kepada",
    defaultGuest: "Bapak/Ibu/Saudara/i",
    invitation: "Dengan penuh sukacita, kami mengundang Anda untuk hadir di hari pernikahan kami.",
    openButton: "Buka Undangan",
  },
  nav: [
    { href: "#home", label: "Home" },
    { href: "#couple", label: "Mempelai" },
    { href: "#story", label: "Love Story" },
    { href: "#event", label: "Acara" },
    { href: "#gallery", label: "Galeri" },
    { href: "#rsvp", label: "RSVP & Ucapan" },
    { href: "#gift", label: "Wedding Gift" },
  ],
  hero: {
    quote:
      "“Ia membuat segala sesuatu indah pada waktunya, bahkan Ia memberikan kekekalan dalam hati mereka.”",
    source: "Pengkhotbah 3:11",
  },
  couple: {
    groom: "The Groom",
    bride: "The Bride",
    sonOf: "Putra dari",
    daughterOf: "Putri dari",
  },
  story: { title: "Our Love Story" },
  event: {
    title: "Save The Date",
    units: { days: "Hari", hours: "Jam", minutes: "Menit", seconds: "Detik" },
    calendarButton: "Simpan Tanggal",
    mapButton: "Buka Maps",
  },
  gallery: {
    title: "Our Moments",
    subtitle: "Potongan kecil dari perjalanan yang membawa kami sampai di hari ini.",
    quote:
      "“Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan.”",
    source: "Kolose 3:14",
  },
  rsvp: {
    title: "RSVP & Wishes",
    subtitle: "Mohon konfirmasi kehadiran Anda, dan titipkan doa serta ucapan untuk kami.",
    name: "Nama",
    message: "Doa & Ucapan",
    attendance: "Konfirmasi Kehadiran",
    yes: "Hadir",
    no: "Tidak Hadir",
    submit: "Kirim",
    submitting: "Mengirim...",
    success: "Terima kasih, konfirmasi dan ucapan Anda sudah kami terima.",
    again: "Kirim lagi",
    attendanceRequired: "Pilih dulu konfirmasi kehadiran Anda.",
    error: "Maaf, konfirmasi belum terkirim. Silakan coba lagi.",
    notConfigured: "Formulir RSVP belum aktif. Silakan coba lagi nanti.",
  },
  wishes: {
    loading: "Memuat ucapan...",
    empty: "Belum ada ucapan. Jadilah yang pertama mengirimkan doa.",
    error: "Ucapan belum bisa dimuat. Silakan muat ulang halaman.",
    notConfigured: "Ucapan para tamu akan tampil di sini.",
    previous: "← Sebelumnya",
    next: "Berikutnya →",
  },
  gift: {
    title: "Wedding Gift",
    subtitle:
      "Kehadiran dan doa Anda adalah hadiah terindah bagi kami. Bila ingin mengirimkan tanda kasih, Anda dapat menggunakan informasi berikut.",
    address: "Alamat Kirim Kado",
  },
  closing: {
    title: "Thank You",
    body: "Terima kasih atas doa dan kasih yang Anda berikan. Sampai bertemu di hari bahagia kami.",
  },
};

export type PostCategory =
  | "MEP"
  | "Maintenance"
  | "IoT"
  | "Engineering"
  | "Smart Building";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO (YYYY-MM-DD)
  category: PostCategory;
  excerpt: string;
  readingMinutes: number;
  seo: {
    title: string;
    description: string;
  };
  blocks: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "checklist-preventive-maintenance-mep",
    title: "Checklist Preventive Maintenance MEP yang Tidak Mengganggu Operasional",
    date: "2025-10-08",
    category: "Maintenance",
    excerpt:
      "Preventive maintenance sering dianggap “ribet” karena takut mengganggu operasional. Padahal, dengan urutan kerja yang tepat, downtime bisa ditekan dan temuan jadi lebih rapi.",
    readingMinutes: 6,
    seo: {
      title: "Checklist Preventive Maintenance MEP",
      description:
        "Panduan checklist preventive maintenance MEP yang praktis, aman, dan minim gangguan operasional—mulai dari panel listrik, plumbing, hingga area utilitas.",
    },
    blocks: [
      {
        type: "p",
        text: "Preventive maintenance yang baik itu bukan yang paling panjang checklist-nya, tapi yang konsisten dijalankan. Kuncinya: urutan kerja, akses area, dan pencatatan temuan yang jelas.",
      },
      { type: "h2", text: "Mulai dari area yang paling “riskan”" },
      {
        type: "p",
        text: "Kalau waktunya mepet, fokus dulu ke titik dengan dampak terbesar: panel utama, pompa, valve kritis, dan jalur distribusi yang padat. Dari situ baru turun ke area pendukung.",
      },
      { type: "h3", text: "Checklist ringkas yang sering terlewat" },
      {
        type: "ul",
        items: [
          "Panel: kebersihan, kekencangan koneksi, dan tanda panas/overheat.",
          "Plumbing: kebocoran kecil, tekanan tidak stabil, dan kondisi valve.",
          "Pompa: suara/getaran tidak normal, seal, dan kebocoran di housing.",
          "Dokumentasi: foto temuan + lokasi yang spesifik (bukan “area belakang”).",
        ],
      },
      {
        type: "p",
        text: "Setelah inspeksi, pisahkan rekomendasi menjadi quick wins (bisa dieksekusi cepat) dan perbaikan bertahap (butuh jadwal atau pengadaan). Ini yang membuat laporan “hidup” dan benar-benar dipakai.",
      },
    ],
  },
  {
    slug: "smart-building-mulai-dari-masalah",
    title: "Smart Building Bukan Sekadar Sensor: Mulai dari Masalah yang Ingin Dipecahkan",
    date: "2025-09-12",
    category: "Smart Building",
    excerpt:
      "Banyak proyek IoT berhenti di “pasang sensor”. Padahal yang dicari tim facility adalah keputusan yang lebih cepat: apa yang harus dilakukan, kapan, dan dampaknya apa.",
    readingMinutes: 7,
    seo: {
      title: "Smart Building yang Berfungsi",
      description:
        "Cara memulai proyek Smart Building yang realistis: tentukan masalah, metrik, alur respons, lalu pilih sensor dan dashboard yang benar-benar terpakai.",
    },
    blocks: [
      {
        type: "p",
        text: "Smart Building yang bagus tidak harus kompleks. Yang penting: data yang relevan, notifikasi yang tidak “berisik”, dan alur respons yang jelas.",
      },
      { type: "h2", text: "Tiga pertanyaan sebelum memilih perangkat" },
      {
        type: "ul",
        items: [
          "Masalah apa yang ingin diselesaikan? (mis. kebocoran, konsumsi energi, suhu ruang server).",
          "Siapa yang bertindak saat ada alarm, dan dalam berapa menit?",
          "Metrik apa yang menunjukkan perbaikan? (mis. jam downtime, kWh per area, complaint).",
        ],
      },
      {
        type: "p",
        text: "Kalau pertanyaan ini belum jelas, dashboard secanggih apa pun akan jadi pajangan. Mulai kecil, ukur dampak, baru scale.",
      },
    ],
  },
  {
    slug: "membaca-panel-schedule-saat-gangguan",
    title: "Cara Membaca Panel Schedule dengan Cepat Saat Terjadi Gangguan",
    date: "2025-08-21",
    category: "MEP",
    excerpt:
      "Saat listrik bermasalah, yang dibutuhkan bukan panik, tapi informasi. Panel schedule yang rapi membantu Anda menemukan jalur, beban, dan titik pemeriksaan dalam hitungan menit.",
    readingMinutes: 5,
    seo: {
      title: "Membaca Panel Schedule Saat Gangguan",
      description:
        "Tips membaca panel schedule dengan cepat saat gangguan: identifikasi feeder, beban kritis, dan langkah pengecekan yang aman untuk tim maintenance.",
    },
    blocks: [
      {
        type: "p",
        text: "Panel schedule itu seperti peta. Semakin rapi peta-nya, semakin cepat Anda menentukan langkah aman berikutnya.",
      },
      { type: "h2", text: "Prioritas: beban kritis dan jalur feeder" },
      {
        type: "p",
        text: "Mulai dari beban yang berdampak langsung (server, pompa, area produksi). Pastikan Anda tahu feeder-nya, proteksi yang dipakai, dan beban total yang sedang berjalan.",
      },
      { type: "h3", text: "Tanda schedule yang “sehat”" },
      {
        type: "ul",
        items: [
          "Nama beban spesifik, bukan sekadar “lampu”.",
          "Rating proteksi dan kabel tercatat dengan konsisten.",
          "Ada catatan perubahan (revisi) saat ada penambahan beban.",
        ],
      },
    ],
  },
  {
    slug: "commissioning-yang-sering-dilompati",
    title: "Commissioning: Tahap yang Sering Dilompati, Padahal Menyelamatkan Banyak Waktu",
    date: "2025-07-18",
    category: "Engineering",
    excerpt:
      "Proyek selesai instalasi belum berarti siap operasi. Commissioning membantu menemukan masalah sejak awal—lebih murah dan lebih rapi daripada perbaikan setelah dipakai.",
    readingMinutes: 6,
    seo: {
      title: "Commissioning MEP: Kenapa Penting",
      description:
        "Memahami commissioning pada proyek MEP: checklist uji, serah-terima, dan dokumentasi yang membuat sistem siap operasi dan mudah dipelihara.",
    },
    blocks: [
      {
        type: "p",
        text: "Commissioning bukan formalitas. Ini tahap untuk memastikan sistem bekerja sesuai tujuan, bukan sekadar “nyala”.",
      },
      { type: "h2", text: "Yang perlu ada di checklist commissioning" },
      {
        type: "ul",
        items: [
          "Fungsi dasar per perangkat (on/off, proteksi, alarm).",
          "Simulasi kondisi tertentu (mis. valve ditutup, tekanan turun).",
          "Dokumentasi parameter final dan hasil uji.",
        ],
      },
      {
        type: "p",
        text: "Bila commissioning dilakukan rapi, fase maintenance berikutnya jauh lebih ringan karena baseline-nya jelas.",
      },
    ],
  },
  {
    slug: "monitoring-energi-data-yang-berguna",
    title: "Monitoring Energi: Data Apa yang Benar-benar Berguna untuk Tim Facility",
    date: "2025-06-05",
    category: "IoT",
    excerpt:
      "Tidak semua data perlu ditampilkan. Untuk monitoring energi, yang penting adalah pola, anomali, dan titik penghematan yang bisa dieksekusi—bukan sekadar grafik ramai.",
    readingMinutes: 7,
    seo: {
      title: "Monitoring Energi untuk Smart Building",
      description:
        "Rekomendasi data monitoring energi yang paling berguna: baseline, peak load, anomali, serta cara membuat alarm yang actionable untuk tim facility.",
    },
    blocks: [
      {
        type: "p",
        text: "Mulailah dari baseline: konsumsi normal per hari/minggu. Dari situ, anomali akan terlihat tanpa perlu grafik berlapis-lapis.",
      },
      { type: "h2", text: "Tiga metrik yang paling sering dipakai" },
      {
        type: "ul",
        items: [
          "kWh per area / tenant (untuk prioritas penghematan).",
          "Peak load (untuk menghindari lonjakan dan penalti).",
          "Jam operasi per perangkat (untuk pola penggunaan dan maintenance).",
        ],
      },
      {
        type: "p",
        text: "Dashboard yang baik membantu tim mengambil keputusan: kapan perlu inspeksi, area mana yang boros, dan tindakan apa yang paling cepat berdampak.",
      },
    ],
  },
  {
    slug: "value-engineering-hemat-tanpa-korban",
    title: "Value Engineering: Menghemat Biaya Tanpa Mengorbankan Kualitas",
    date: "2025-05-10",
    category: "Engineering",
    excerpt:
      "Penghematan yang sehat bukan dari memotong spesifikasi sembarangan, tapi dari memilih solusi yang tepat guna, mudah dirawat, dan sesuai konteks lapangan.",
    readingMinutes: 6,
    seo: {
      title: "Value Engineering untuk Proyek MEP",
      description:
        "Pendekatan value engineering pada proyek MEP dan engineering: optimasi desain, pemilihan perangkat, serta penghematan yang tetap menjaga reliability dan safety.",
    },
    blocks: [
      {
        type: "p",
        text: "Value engineering yang baik terasa “masuk akal” ketika dibaca tim lapangan. Bukan sekadar angka di kertas.",
      },
      { type: "h2", text: "Contoh optimasi yang sering berhasil" },
      {
        type: "ul",
        items: [
          "Mengurangi bentrok jalur utilitas lewat koordinasi desain awal.",
          "Memilih perangkat dengan ketersediaan spare part yang jelas.",
          "Menyederhanakan kontrol tanpa mengurangi fitur keselamatan.",
        ],
      },
      {
        type: "p",
        text: "Yang perlu dijaga: kemudahan maintenance dan dokumentasi. Karena biaya terbesar sering muncul setelah sistem dipakai, bukan saat instalasi.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}


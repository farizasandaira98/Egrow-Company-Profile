export type ServiceSlug =
  | "mep"
  | "reparasi-maintenance"
  | "iot"
  | "desain-engineering";

export type ServiceCategory = "MEP" | "Maintenance" | "IoT" | "Engineering";

export type Service = {
  slug: ServiceSlug;
  title: string;
  category: ServiceCategory;
  summary: string;
  highlights: string[];
  deliverables: string[];
  seo: {
    title: string;
    description: string;
  };
};

export const services: Service[] = [
  {
    slug: "mep",
    title: "MEP (Mechanical, Electrical, Plumbing)",
    category: "MEP",
    summary:
      "Perencanaan, instalasi, hingga commissioning sistem MEP yang rapi dan mudah dipelihara—mulai dari gedung komersial sampai fasilitas industri.",
    highlights: [
      "Survey & kebutuhan kapasitas (beban, utilitas, layout).",
      "Instalasi listrik, panel, grounding, hingga penataan kabel yang tertib.",
      "Sistem plumbing (air bersih, air kotor), pompa, dan kontrol dasar.",
      "Dokumentasi as-built, label, dan checklist pengujian.",
    ],
    deliverables: [
      "Shop drawing / as-built drawing (sesuai kebutuhan).",
      "Checklist testing & commissioning.",
      "Dokumentasi panel schedule & penandaan instalasi.",
      "Rekomendasi perawatan dan SOP sederhana.",
    ],
    seo: {
      title: "Layanan MEP (Mechanical, Electrical, Plumbing)",
      description:
        "Layanan MEP profesional: perencanaan, instalasi, testing & commissioning dengan dokumentasi rapi untuk operasional yang aman dan efisien.",
    },
  },
  {
    slug: "reparasi-maintenance",
    title: "Reparasi & Maintenance",
    category: "Maintenance",
    summary:
      "Perawatan preventif, corrective repair, hingga troubleshooting untuk menjaga downtime tetap rendah dan biaya lebih terkendali.",
    highlights: [
      "Preventive maintenance terjadwal dengan checklist yang jelas.",
      "Troubleshooting cepat: analisis akar masalah, bukan tambal-sulam.",
      "Laporan temuan + rekomendasi prioritas (quick wins vs investasi).",
      "Ketersediaan spare part dan standar pekerjaan lapangan.",
    ],
    deliverables: [
      "Jadwal PM (preventive maintenance) dan checklist per area.",
      "Log perbaikan + rekomendasi tindakan lanjutan.",
      "Dokumentasi inspeksi (foto/temuan) bila dibutuhkan.",
      "SOP ringkas untuk tim internal.",
    ],
    seo: {
      title: "Layanan Reparasi & Maintenance",
      description:
        "Perawatan dan perbaikan sistem MEP dengan metode preventif dan corrective repair, lengkap dengan laporan yang mudah dipahami tim fasilitas.",
    },
  },
  {
    slug: "iot",
    title: "Internet of Things (IoT) & Smart Building",
    category: "IoT",
    summary:
      "Monitoring, otomasi, dan integrasi sensor untuk Smart Building—mulai dari energi, suhu, kelembapan, hingga status perangkat di lapangan.",
    highlights: [
      "Desain arsitektur IoT: sensor, gateway, jaringan, dan data flow.",
      "Dashboard monitoring dan notifikasi (threshold & alarm).",
      "Integrasi perangkat (metering, HVAC, pompa) sesuai kebutuhan.",
      "Fokus pada reliability: logging, audit trail, dan perawatan.",
    ],
    deliverables: [
      "Dokumen arsitektur & topologi jaringan.",
      "Dashboard / tampilan monitoring (MVP hingga versi lanjut).",
      "Konfigurasi notifikasi dan log data.",
      "Dokumentasi instalasi dan panduan operasional.",
    ],
    seo: {
      title: "Layanan IoT & Smart Building",
      description:
        "Implementasi IoT untuk monitoring energi dan Smart Building: sensor, dashboard, integrasi perangkat, serta notifikasi yang membantu keputusan cepat.",
    },
  },
  {
    slug: "desain-engineering",
    title: "Desain & Engineering",
    category: "Engineering",
    summary:
      "Dari konsep sampai gambar kerja: perhitungan teknis, koordinasi desain, dan engineering yang realistis untuk kebutuhan lapangan.",
    highlights: [
      "Perhitungan kapasitas dan pemilihan perangkat yang tepat guna.",
      "Koordinasi desain antar-disiplin agar minim revisi di lapangan.",
      "Value engineering: efisiensi tanpa mengorbankan keselamatan.",
      "Dokumentasi yang memudahkan eksekusi dan serah terima.",
    ],
    deliverables: [
      "Gambar kerja / koordinasi (sesuai ruang lingkup).",
      "Spesifikasi teknis dan BOQ (bila diperlukan).",
      "Dokumen evaluasi & rekomendasi engineering.",
      "As-built dan catatan perubahan (bila dibutuhkan).",
    ],
    seo: {
      title: "Layanan Desain & Engineering",
      description:
        "Desain & engineering untuk MEP dan proyek teknologi: perhitungan teknis, gambar kerja, koordinasi desain, dan value engineering untuk hasil yang rapi.",
    },
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}


import type { ServiceCategory, ServiceSlug } from "./services";

export type Project = {
  slug: string;
  title: string;
  category: ServiceCategory;
  location: string;
  year: string;
  services: ServiceSlug[];
  summary: string;
  scope: string[];
  outcomes: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "revitalisasi-panel-distribusi-cikarang",
    title: "Revitalisasi Panel & Jalur Distribusi",
    category: "MEP",
    location: "Cikarang, Bekasi",
    year: "2024",
    services: ["mep"],
    summary:
      "Penataan ulang panel distribusi, perapihan jalur kabel, serta penandaan yang konsisten untuk memudahkan inspeksi dan troubleshooting.",
    scope: [
      "Audit kondisi panel dan jalur distribusi.",
      "Re-routing kabel + penataan tray/ducting yang lebih rapi.",
      "Labeling, update panel schedule, dan dokumentasi as-built.",
      "Pengujian dasar dan checklist keselamatan.",
    ],
    outcomes: [
      "Akses panel lebih aman dan mudah diaudit.",
      "Waktu troubleshooting berkurang karena identifikasi jalur jelas.",
      "Dokumentasi serah-terima lebih tertib.",
    ],
    tags: ["Panel", "Distribusi", "K3", "As-built"],
  },
  {
    slug: "preventive-maintenance-plumbing-gudang",
    title: "Preventive Maintenance Plumbing & Pompa",
    category: "Maintenance",
    location: "Tangerang",
    year: "2025",
    services: ["reparasi-maintenance"],
    summary:
      "Program preventive maintenance untuk sistem pompa dan plumbing dengan checklist terukur serta laporan temuan yang mudah di-follow up.",
    scope: [
      "Inspeksi berkala (kebocoran, tekanan, valve, dan sambungan).",
      "Pembersihan strainers, pengecekan pompa, dan pengencangan koneksi.",
      "Pencatatan temuan + rekomendasi tindakan prioritas.",
    ],
    outcomes: [
      "Temuan kritis terdeteksi lebih awal sebelum menjadi downtime.",
      "Tim fasilitas memiliki checklist dan histori yang konsisten.",
    ],
    tags: ["Maintenance", "Pompa", "Plumbing"],
  },
  {
    slug: "monitoring-energi-iot-perkantoran",
    title: "Monitoring Energi Berbasis IoT",
    category: "IoT",
    location: "Jakarta",
    year: "2024",
    services: ["iot"],
    summary:
      "Implementasi metering dan dashboard monitoring untuk memetakan konsumsi listrik per area, lengkap dengan alarm threshold.",
    scope: [
      "Pemasangan metering dan sensor sesuai kebutuhan.",
      "Gateway + integrasi data ke dashboard monitoring.",
      "Notifikasi berbasis threshold dan histori data.",
    ],
    outcomes: [
      "Visibilitas konsumsi energi lebih jelas per area.",
      "Tim dapat menindaklanjuti anomali lebih cepat.",
    ],
    tags: ["IoT", "Energy Monitoring", "Dashboard"],
  },
  {
    slug: "koordinasi-desain-mep-renovasi-tenant",
    title: "Koordinasi Desain MEP Renovasi Tenant",
    category: "Engineering",
    location: "Bandung",
    year: "2023",
    services: ["desain-engineering"],
    summary:
      "Penyusunan gambar kerja dan koordinasi antar-disiplin untuk renovasi area tenant agar minim bentrok saat eksekusi.",
    scope: [
      "Koordinasi layout MEP dengan kondisi eksisting.",
      "Review jalur utilitas dan akses maintenance.",
      "Dokumentasi revisi dan catatan perubahan.",
    ],
    outcomes: [
      "Revisi lapangan berkurang karena koordinasi lebih matang.",
      "Gambar kerja lebih siap untuk eksekusi.",
    ],
    tags: ["Engineering", "Gambar Kerja", "Koordinasi"],
  },
  {
    slug: "troubleshooting-gangguan-listrik-berulang",
    title: "Troubleshooting Gangguan Kelistrikan Berulang",
    category: "Maintenance",
    location: "Surabaya",
    year: "2024",
    services: ["reparasi-maintenance", "mep"],
    summary:
      "Analisis akar masalah pada gangguan kelistrikan yang berulang, disertai tindakan perbaikan dan rekomendasi mitigasi.",
    scope: [
      "Inspeksi panel dan koneksi kritis (panas, longgar, overload).",
      "Pemeriksaan proteksi dan penyesuaian jika diperlukan.",
      "Penyusunan catatan temuan dan saran perbaikan bertahap.",
    ],
    outcomes: [
      "Gangguan berulang berkurang setelah penanganan akar masalah.",
      "Tim mendapatkan daftar tindakan pencegahan yang praktis.",
    ],
    tags: ["Troubleshooting", "Electrical", "Reliability"],
  },
  {
    slug: "leak-detection-water-level-hotel",
    title: "Leak Detection & Water Level Monitoring",
    category: "IoT",
    location: "Yogyakarta",
    year: "2023",
    services: ["iot", "mep"],
    summary:
      "Monitoring level tangki dan deteksi kebocoran untuk membantu tim operasional merespons lebih cepat sebelum berdampak ke tamu.",
    scope: [
      "Sensor water level + deteksi kebocoran pada titik rawan.",
      "Notifikasi WhatsApp/email untuk alarm kritis.",
      "Dokumentasi titik sensor dan panduan respons.",
    ],
    outcomes: [
      "Respons insiden lebih cepat dan terdokumentasi.",
      "Risiko gangguan layanan bisa ditekan.",
    ],
    tags: ["Smart Building", "IoT", "Water System"],
  },
  {
    slug: "desain-ventilasi-area-produksi",
    title: "Desain Ventilasi & Exhaust Area Produksi",
    category: "Engineering",
    location: "Karawang",
    year: "2025",
    services: ["desain-engineering"],
    summary:
      "Perhitungan kebutuhan airflow dan rancangan sistem ventilasi/exhaust yang mempertimbangkan kenyamanan kerja dan akses perawatan.",
    scope: [
      "Survey kondisi eksisting dan kebutuhan area.",
      "Perhitungan kapasitas dan pemilihan perangkat.",
      "Rencana jalur ducting dan titik maintenance.",
    ],
    outcomes: [
      "Rancangan lebih realistis untuk dieksekusi di lapangan.",
      "Dokumen teknis memudahkan pengadaan dan instalasi.",
    ],
    tags: ["HVAC", "Engineering", "Ventilasi"],
  },
  {
    slug: "upgrade-lighting-kontrol-area-kantor",
    title: "Upgrade Lighting & Kontrol Area Kantor",
    category: "MEP",
    location: "Jakarta",
    year: "2023",
    services: ["mep"],
    summary:
      "Penggantian lighting dan penataan kontrol dasar untuk meningkatkan efisiensi serta kualitas pencahayaan, tanpa mengganggu operasional.",
    scope: [
      "Audit titik lampu dan kebutuhan lux per area.",
      "Penggantian armatur + penataan jalur kabel.",
      "Penyesuaian kontrol (switching) dan labeling.",
    ],
    outcomes: [
      "Kualitas pencahayaan lebih merata dan nyaman.",
      "Penggunaan energi lebih terkendali lewat kontrol yang jelas.",
    ],
    tags: ["Lighting", "Efisiensi Energi", "MEP"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}


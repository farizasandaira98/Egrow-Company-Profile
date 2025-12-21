export type ClientItem = {
  label: string;
  industry: string;
};

export type PartnerItem = {
  label: string;
  focus: string;
};

export const clients: ClientItem[] = [
  { label: "Fasilitas Manufaktur", industry: "Manufaktur & Produksi" },
  { label: "Gudang & Logistik", industry: "Logistik" },
  { label: "Gedung Perkantoran", industry: "Komersial" },
  { label: "Hospitality", industry: "Hotel & Apartemen" },
  { label: "Retail & Tenant", industry: "Komersial" },
  { label: "Workshop & Utility Area", industry: "Teknik" },
];

export const partners: PartnerItem[] = [
  { label: "Kontraktor Sipil", focus: "Koordinasi lapangan & jadwal" },
  { label: "Supplier Panel & Komponen", focus: "Pengadaan sesuai spesifikasi" },
  { label: "Vendor Sensor & Device", focus: "Integrasi IoT & perangkat" },
  { label: "Integrator Jaringan", focus: "Konektivitas & topologi" },
];


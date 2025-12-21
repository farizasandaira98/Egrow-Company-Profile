import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clients, partners } from "@/lib/data/clients";

export const metadata: Metadata = {
  title: "Klien & Mitra",
  description:
    "Klien dan mitra kerja Ergrow Technology Solutions. Kolaborasi lintas disiplin untuk proyek MEP, Maintenance, IoT, Smart Building, dan Engineering.",
};

export default function ClientsPartnersPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-14">
        <Reveal as="header" className="space-y-5">
          <Badge>Klien & Mitra</Badge>
          <h1 className="type-h1 text-text">
            Kolaborasi yang rapi menghasilkan eksekusi yang mulus
          </h1>
          <p className="type-body max-w-3xl text-muted">
            Kami bekerja dengan tim facility, engineering, dan procurement di
            berbagai sektor. Untuk menjaga kualitas, kami juga berkolaborasi
            dengan mitra teknis yang tepat—sesuai kebutuhan proyek.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/portofolio" variant="secondary" size="lg">
              Lihat Portofolio
            </ButtonLink>
            <ButtonLink href="/kontak" variant="primary" size="lg">
              Ajukan Kebutuhan
            </ButtonLink>
          </div>
        </Reveal>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Klien"
              title="Jenis organisasi yang biasa kami bantu"
              description="Untuk versi live, bagian ini dapat diisi logo dan nama perusahaan (dengan izin). Di versi desain ini, kami tampilkan format dan struktur tampilannya."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clients.map((c, idx) => (
              <Reveal key={c.label} as="div" delayMs={60 + idx * 60}>
                <Card interactive className="p-6">
                  <p className="type-caption font-semibold text-muted">
                    {c.industry}
                  </p>
                  <h2 className="mt-3 type-h3 text-text">{c.label}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Biasanya membutuhkan SLA yang jelas, akses maintenance yang
                    mudah, serta dokumentasi serah-terima yang tertib.
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Mitra"
              title="Partner yang memperkuat eksekusi di lapangan"
              description="Kami memilih mitra berdasarkan kesiapan teknis, komunikasi, dan konsistensi kualitas."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {partners.map((p, idx) => (
              <Reveal key={p.label} as="div" delayMs={60 + idx * 60}>
                <Card interactive className="p-6">
                  <h3 className="type-h3 text-text">{p.label}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{p.focus}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section>
          <Reveal as="div" delayMs={80}>
            <Card className="overflow-hidden p-8 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <p className="type-caption font-semibold text-muted">Kolaborasi</p>
                <h2 className="type-h2 text-text">
                  Punya mitra sendiri? Tidak masalah.
                </h2>
                <p className="text-sm leading-7 text-muted">
                  Kami fleksibel berkolaborasi dengan vendor existing, kontraktor
                  utama, maupun tim internal Anda. Yang kami jaga: standar kerja,
                  alur komunikasi, dan output dokumentasi.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <ButtonLink href="/kontak" variant="primary" size="lg">
                  Hubungi Kami
                </ButtonLink>
              </div>
            </div>
          </Card>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}

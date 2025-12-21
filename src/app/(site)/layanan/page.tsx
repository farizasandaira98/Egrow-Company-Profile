import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan Ergrow Technology Solutions: MEP, Reparasi & Maintenance, IoT / Smart Building, serta Desain & Engineering. Fokus pada kerja rapi dan hasil yang terukur.",
};

export default function ServicesPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-14">
        <Reveal as="header" className="space-y-5">
          <Badge>Layanan</Badge>
          <h1 className="type-h1 text-text">
            Solusi teknis untuk kebutuhan MEP, Maintenance, IoT, dan Engineering
          </h1>
          <p className="type-body max-w-3xl text-muted">
            Kami membantu bisnis B2B dari tahap awal (audit & desain) hingga
            implementasi dan perawatan. Tujuan akhirnya sederhana: sistem bekerja
            stabil, mudah dipelihara, dan dokumentasinya jelas.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/kontak" variant="primary" size="lg">
              Konsultasi Kebutuhan
            </ButtonLink>
            <ButtonLink href="/portofolio" variant="secondary" size="lg">
              Lihat Portofolio
            </ButtonLink>
          </div>
        </Reveal>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Ruang Lingkup"
              title="Empat layanan inti yang saling terhubung"
              description="MEP yang rapi membuat maintenance lebih ringan. IoT membantu monitoring lebih cepat. Engineering memastikan semuanya realistis saat dieksekusi."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, idx) => (
              <Reveal key={s.slug} as="div" delayMs={60 + idx * 60}>
                <Link href={`/layanan/${s.slug}`} className="group block">
                  <Card interactive className="h-full p-6">
                    <p className="type-caption font-semibold text-muted">
                      {s.category}
                    </p>
                    <h2 className="mt-3 type-h3 text-text transition-colors duration-300 ease-out-premium group-hover:text-primary">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {s.summary}
                    </p>
                    <p className="mt-6 text-sm font-medium text-text underline decoration-border group-hover:decoration-[color:var(--ring)]">
                      Detail layanan
                    </p>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Cara Kerja"
              title="Proses yang disiplin, tanpa ribet"
              description="Agar hasilnya konsisten, kami menjaga alur kerja tetap jelas—mulai dari survey sampai serah-terima."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                t: "Survey & scope",
                d: "Diskusi kebutuhan, cek kondisi eksisting, lalu sepakati ruang lingkup.",
              },
              {
                t: "Rencana teknis",
                d: "Metode kerja, jadwal, dan output dokumen ditetapkan sejak awal.",
              },
              {
                t: "Eksekusi rapi",
                d: "Checklist, labeling, serta koordinasi lapangan dijaga konsisten.",
              },
              {
                t: "Testing & handover",
                d: "Uji fungsi, perbaikan temuan, lalu serah-terima dengan dokumentasi.",
              },
            ].map((item, idx) => (
              <Reveal key={item.t} as="div" delayMs={60 + idx * 60}>
                <Card interactive className="p-6">
                  <h3 className="type-h3 text-text">{item.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.d}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

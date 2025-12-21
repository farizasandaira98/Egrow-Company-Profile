import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceBySlug, services, type Service } from "@/lib/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Layanan" };
  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

function ServiceHero({ service }: { service: Service }) {
  return (
    <header className="grid items-start gap-10 lg:grid-cols-12">
      <Reveal as="div" className="space-y-5 lg:col-span-7">
        <Badge>{service.category}</Badge>
        <h1 className="type-h1 text-text">{service.title}</h1>
        <p className="type-body max-w-2xl text-muted">{service.summary}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/kontak" variant="primary" size="lg">
            Minta Penawaran
          </ButtonLink>
          <ButtonLink href="/portofolio" variant="secondary" size="lg">
            Lihat Portofolio Terkait
          </ButtonLink>
        </div>
        <p className="text-sm text-muted">
          Ingin melihat semua layanan?{" "}
          <Link className="underline hover:text-text" href="/layanan">
            Kembali ke daftar layanan
          </Link>
          .
        </p>
      </Reveal>

      <Reveal as="div" className="lg:col-span-5" delayMs={120}>
        <Card interactive className="overflow-hidden p-7">
          <p className="type-caption font-semibold text-muted">Ringkasannya</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {service.highlights.slice(0, 4).map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </header>
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-14">
        <ServiceHero service={service} />

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Cakupan"
              title="Apa yang kami kerjakan"
              description="Ruang lingkup bisa disesuaikan. Berikut contoh aktivitas yang umum dilakukan pada layanan ini."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal as="div" className="lg:col-span-7" delayMs={80}>
              <Card interactive className="p-7">
                <ul className="grid gap-3 text-sm text-muted sm:grid-cols-2">
                  {service.highlights.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal as="div" className="lg:col-span-5" delayMs={140}>
              <Card interactive className="p-7">
                <h2 className="type-h3 text-text">Output / deliverables</h2>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Kami upayakan output yang bisa dipakai tim internal: jelas,
                  tertib, dan mudah ditelusuri.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted">
                  {service.deliverables.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </section>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Manfaat"
              title="Apa untungnya untuk tim Anda?"
              description="Yang paling terasa biasanya setelah proyek berjalan: respon lebih cepat, risiko berkurang, dan pemeliharaan lebih mudah."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                t: "Lebih mudah dipelihara",
                d: "Akses perawatan dipikirkan sejak awal, termasuk penandaan dan layout.",
              },
              {
                t: "Waktu troubleshooting lebih singkat",
                d: "Dokumentasi dan struktur kerja yang jelas membantu tim bertindak cepat.",
              },
              {
                t: "Siap untuk audit dan serah-terima",
                d: "Handover tidak hanya “selesai”, tapi ada catatan yang bisa ditelusuri.",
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

        <section>
          <Reveal as="div" delayMs={80}>
            <Card className="overflow-hidden p-8 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <p className="type-caption font-semibold text-muted">Next step</p>
                <h2 className="type-h2 text-text">Mau mulai dari audit ringan dulu?</h2>
                <p className="text-sm leading-7 text-muted">
                  Banyak proyek lebih nyaman dimulai dari scope kecil: survey,
                  baseline, dan daftar prioritas. Setelah itu baru disusun tahap
                  implementasi.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <ButtonLink href="/kontak" variant="primary" size="lg">
                  Hubungi Kami
                </ButtonLink>
                <p className="mt-3 text-xs text-muted">
                  Lihat juga{" "}
                  <Link className="underline hover:text-text" href="/insight">
                    artikel
                  </Link>{" "}
                  seputar MEP, IoT, dan maintenance.
                </p>
              </div>
            </div>
          </Card>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}

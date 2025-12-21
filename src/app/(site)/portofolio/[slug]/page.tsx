import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectBySlug, projects } from "@/lib/data/portfolio";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Portofolio" };
  return {
    title: `${project.title} (${project.year})`,
    description: `${project.summary} Lokasi: ${project.location}. Layanan: ${project.category}.`,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-14">
        <header className="grid gap-10 lg:grid-cols-12">
          <Reveal as="div" className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-surface/70 text-text">{project.category}</Badge>
              <Badge>{project.location}</Badge>
              <Badge>{project.year}</Badge>
            </div>
            <h1 className="type-h1 text-text">{project.title}</h1>
            <p className="type-body max-w-2xl text-muted">{project.summary}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kontak" variant="primary" size="lg">
                Diskusikan Proyek Serupa
              </ButtonLink>
              <ButtonLink href="/portofolio" variant="secondary" size="lg">
                Kembali ke Portofolio
              </ButtonLink>
            </div>
            <p className="text-sm text-muted">
              Lihat layanan terkait:{" "}
              <Link className="underline hover:text-text" href="/layanan">
                daftar layanan
              </Link>
              .
            </p>
          </Reveal>

          <Reveal as="div" className="lg:col-span-5" delayMs={120}>
            <Card interactive className="overflow-hidden p-7">
              <p className="type-caption font-semibold text-muted">
                Ringkasan proyek
              </p>
              <dl className="mt-4 grid gap-4 text-sm">
                <div>
                  <dt className="text-muted">Lokasi</dt>
                  <dd className="mt-1 font-medium text-text">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-muted">Tahun</dt>
                  <dd className="mt-1 font-medium text-text">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-muted">Kategori</dt>
                  <dd className="mt-1 font-medium text-text">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-muted">Tag</dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <Badge key={t} className="bg-surface-2 text-text">
                        {t}
                      </Badge>
                    ))}
                  </dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        </header>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Ruang Lingkup"
              title="Apa saja yang dikerjakan"
              description="Berikut contoh scope yang bisa Anda tampilkan untuk memudahkan klien memahami pekerjaan."
            />
          </Reveal>
          <Reveal as="div" delayMs={80}>
            <Card interactive className="p-7">
              <ul className="grid gap-3 text-sm text-muted sm:grid-cols-2">
                {project.scope.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </section>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Output"
              title="Hasil dan dampak yang dirasakan"
              description="Tanpa perlu klaim berlebihan—cukup tuliskan perubahan yang paling terasa setelah pekerjaan selesai."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.outcomes.map((t, idx) => (
              <Reveal key={t} as="div" delayMs={60 + idx * 60}>
                <Card interactive className="p-6">
                  <p className="text-sm leading-7 text-muted">{t}</p>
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
                <p className="type-caption font-semibold text-muted">
                  Gallery placeholder
                </p>
                <h2 className="type-h2 text-text">
                  Tambahkan foto sebelum–sesudah, diagram, atau dashboard
                </h2>
                <p className="text-sm leading-7 text-muted">
                  Saat handoff ke developer, bagian ini bisa diisi dengan gallery
                  (grid) atau slider. Untuk versi awal, cukup placeholder agar
                  struktur halaman jelas.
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

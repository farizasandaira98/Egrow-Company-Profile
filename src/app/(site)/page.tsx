import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data/portfolio";
import { services } from "@/lib/data/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Ergrow Technology Solutions membantu bisnis merancang, membangun, dan merawat sistem MEP, Maintenance, IoT, dan Engineering—dengan kerja rapi dan dokumentasi jelas.",
};

function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 12h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
      <Card className="relative overflow-hidden p-6 sm:p-7">
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-2">
            <p className="type-caption font-semibold text-muted">Project Control</p>
            <p className="type-h3 text-text">
              Monitoring & dokumentasi lapangan
            </p>
            <p className="type-body text-sm text-muted">
              Mulai dari checklist commissioning, histori maintenance, hingga
              data IoT—semua dibuat agar mudah dipakai tim operasional.
            </p>
          </div>
          <Badge className="border-[color:var(--ring)] bg-surface-2 text-text">
            Fast • Clean • Traceable
          </Badge>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {
              label: "MEP & Utilitas",
              value: "Layout tertib, akses mudah",
            },
            {
              label: "Maintenance",
              value: "Checklist & laporan rutin",
            },
            {
              label: "IoT / Smart Building",
              value: "Sensor, dashboard, alarm",
            },
            {
              label: "Engineering",
              value: "Gambar kerja & koordinasi",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-surface-2/70 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 text-sm font-medium text-text">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-48 w-48 rounded-full bg-primary/15 blur-2xl" />
      </Card>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 sm:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal as="div" className="space-y-7 lg:col-span-6" delayMs={0}>
            <Badge>{site.tagline}</Badge>
            <h1 className="type-h1 text-text">
              Infrastruktur teknis yang rapi, agar operasional berjalan tenang.
            </h1>
            <p className="type-body max-w-xl text-muted sm:text-lg">
              Ergrow Technology Solutions membantu tim facility dan engineering
              membangun sistem{" "}
              <span className="font-medium text-text">MEP</span>,{" "}
              <span className="font-medium text-text">Maintenance</span>,{" "}
              <span className="font-medium text-text">IoT</span>, dan{" "}
              <span className="font-medium text-text">Engineering</span>—dengan
              komunikasi yang jelas dan dokumentasi yang bisa diandalkan.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kontak" variant="primary" size="lg">
                Konsultasi Proyek
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/portofolio" variant="secondary" size="lg">
                Lihat Portofolio
              </ButtonLink>
            </div>

            <div className="grid gap-4 rounded-3xl border border-border bg-surface/60 p-5 text-sm text-muted shadow-sm backdrop-blur sm:grid-cols-3 sm:p-6">
              <div className="space-y-1">
                <p className="font-semibold text-text">Standar kerja jelas</p>
                <p>Checklist, label, dan serah-terima yang tertib.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-text">Respons cepat</p>
                <p>Fokus ke akar masalah, bukan trial-and-error.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-text">Siap scale</p>
                <p>Mulai dari site tunggal hingga multi-lokasi.</p>
              </div>
            </div>
          </Reveal>

          <Reveal as="div" className="lg:col-span-6" delayMs={140}>
            <HeroVisual />
          </Reveal>
        </Container>
      </section>

      <section className="mt-16 sm:mt-20">
        <Container className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Layanan Utama"
              title="Solusi teknis end-to-end untuk kebutuhan B2B"
              description="Kami menggabungkan pengalaman lapangan dan pendekatan engineering. Hasilnya: instalasi rapi, maintenance lebih mudah, dan sistem IoT yang benar-benar dipakai."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {services.map((s, idx) => {
              const span =
                idx === 0
                  ? "lg:col-span-7"
                  : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                      ? "lg:col-span-5"
                      : "lg:col-span-7";

              return (
                <Reveal key={s.slug} as="div" delayMs={80 + idx * 60} className={span}>
                  <Link href={`/layanan/${s.slug}`} className="group block">
                    <Card interactive className="h-full p-6">
                      <div className="flex items-start justify-between gap-3">
                        <p className="type-h3 text-text">{s.category}</p>
                        <span className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface-2 text-text transition-colors duration-300 ease-out-premium group-hover:border-[color:var(--ring)] group-hover:bg-surface">
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        {s.summary}
                      </p>
                      <p className="mt-6 text-sm font-medium text-text underline decoration-border group-hover:decoration-[color:var(--ring)]">
                        Lihat detail layanan
                      </p>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="mt-16 sm:mt-20">
        <Container className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Kenapa Ergrow"
              title="Kerja rapi bukan “bonus”—itu standar"
              description="Banyak masalah di lapangan muncul karena detail kecil yang dibiarkan. Kami biasakan proses yang sederhana tapi disiplin: survei, eksekusi, uji, dokumentasi."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal as="div" className="lg:col-span-7" delayMs={60}>
              <Card interactive className="p-7">
              <h3 className="type-h3 text-text">
                Dokumentasi yang memudahkan tim Anda
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                Dari panel schedule, labeling, hingga histori maintenance—kami
                siapkan agar tim internal tidak mulai dari nol saat terjadi
                insiden atau audit.
              </p>
              <ul className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-2">
                {[
                  "As-built & catatan perubahan yang mudah dicari.",
                  "Checklist commissioning sebelum serah-terima.",
                  "Rekomendasi perawatan yang realistis untuk lapangan.",
                  "Struktur data IoT yang rapi untuk monitoring.",
                ].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              </Card>
            </Reveal>

            <div className="grid gap-6 lg:col-span-5">
              {[
                {
                  title: "Safety & quality mindset",
                  desc: "Pekerjaan lapangan dengan standar K3 dan checklist yang konsisten.",
                },
                {
                  title: "Komunikasi praktis",
                  desc: "Update yang jelas, tidak berputar-putar—biar keputusan cepat.",
                },
                {
                  title: "Integrasi lintas disiplin",
                  desc: "MEP, IoT, dan engineering berjalan dalam satu benang merah.",
                },
              ].map((item, idx) => (
                <Reveal key={item.title} as="div" delayMs={120 + idx * 70}>
                  <Card interactive className="p-6">
                    <h3 className="type-h3 text-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {item.desc}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="mt-16 sm:mt-20">
        <Container className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Portofolio"
              title="Contoh proyek dan ruang lingkup pekerjaan"
              description="Beberapa contoh format portofolio yang bisa Anda tampilkan: kategori layanan, lokasi, tahun, dan ringkasan scope."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {projects.slice(0, 6).map((p, idx) => {
              const span = idx === 0 ? "lg:col-span-8" : "lg:col-span-4";
              return (
              <Reveal key={p.slug} as="div" delayMs={80 + idx * 60} className={span}>
              <Link href={`/portofolio/${p.slug}`} className="group block">
                <Card interactive className="h-full overflow-hidden">
                  <div className="relative h-40 bg-gradient-to-br from-primary/15 via-surface-2 to-accent/15">
                    <div className="absolute inset-0 opacity-70 [background:linear-gradient(to_right,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:40px_40px]" />
                    <div className="absolute left-5 top-5">
                      <Badge className="bg-surface/80 text-text">{p.category}</Badge>
                    </div>
                  </div>
                  <div className="space-y-3 p-6">
                    <h3 className="type-h3 text-text transition-colors duration-300 ease-out-premium group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-7 text-muted">{p.summary}</p>
                    <p className="flex items-center justify-between text-xs text-muted">
                      <span>
                        {p.location} • {p.year}
                      </span>
                      <span className="font-medium text-text">Detail</span>
                    </p>
                  </div>
                </Card>
              </Link>
              </Reveal>
            );
            })}
          </div>

          <div className="flex justify-center">
            <ButtonLink href="/portofolio" variant="secondary" size="lg">
              Jelajahi Portofolio
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="mt-16 sm:mt-20">
        <Container>
          <Reveal as="div" delayMs={80}>
            <Card className="overflow-hidden p-8 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <p className="type-caption font-semibold text-muted">Siap diskusi?</p>
                <h2 className="type-h2 text-text">
                  Ceritakan kebutuhan proyek Anda—kami bantu susun langkahnya.
                </h2>
                <p className="text-sm leading-7 text-muted">
                  Bisa mulai dari audit ringan, scope bertahap, atau langsung
                  perencanaan detail. Yang penting: targetnya jelas dan bisa
                  dieksekusi.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <ButtonLink href="/kontak" variant="primary" size="lg">
                  Hubungi Kami
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <p className="mt-3 text-xs text-muted">
                  Atau lihat{" "}
                  <Link className="underline hover:text-text" href="/layanan">
                    daftar layanan
                  </Link>
                  .
                </p>
              </div>
            </div>
          </Card>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

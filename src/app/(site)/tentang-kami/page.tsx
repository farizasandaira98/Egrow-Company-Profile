import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenal lebih dekat dengan Ergrow Technology Solutions—partner teknis untuk MEP, Maintenance, IoT, Smart Building, dan Engineering dengan proses kerja rapi dan terukur.",
};

export default function AboutPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-14">
        <header className="grid items-start gap-8 lg:grid-cols-12">
          <Reveal as="div" className="space-y-5 lg:col-span-7">
            <Badge>Tentang Ergrow</Badge>
            <h1 className="type-h1 text-text">
              Partner teknis yang mengutamakan kerapian kerja dan kejelasan data.
            </h1>
            <p className="type-body max-w-2xl text-muted">
              Kami bergerak di bidang MEP (Mechanical, Electrical, Plumbing),
              reparasi &amp; maintenance, Internet of Things (IoT), serta desain
              &amp; engineering. Fokus kami bukan hanya menyelesaikan pekerjaan,
              tapi membuat sistem lebih mudah dipelihara dan siap bertumbuh.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/portofolio" variant="secondary" size="lg">
                Lihat Portofolio
              </ButtonLink>
              <ButtonLink href="/kontak" variant="primary" size="lg">
                Diskusi Kebutuhan
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal as="div" className="lg:col-span-5" delayMs={120}>
            <Card interactive className="overflow-hidden p-7">
            <p className="type-caption font-semibold text-muted">Cara kami berpikir</p>
            <p className="mt-3 type-h3 text-text">
              “Kerja rapi itu menghemat biaya.”
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Kerapian instalasi, labeling, dan dokumentasi sering terlihat
              sepele—padahal itu yang paling terasa saat audit, troubleshooting,
              atau handover ke tim internal.
            </p>
            <div className="mt-6 grid gap-3">
              {[
                {
                  k: "Praktis",
                  v: "Solusi dibuat sesuai kondisi lapangan, bukan teori di atas kertas.",
                },
                {
                  k: "Terukur",
                  v: "Ada checklist, catatan temuan, dan output yang jelas.",
                },
                {
                  k: "Terhubung",
                  v: "MEP, engineering, dan IoT dipandang sebagai satu sistem.",
                },
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-2xl border border-border bg-surface-2/70 p-4"
                >
                  <p className="type-caption font-semibold text-muted">{item.k}</p>
                  <p className="mt-2 text-sm text-text">{item.v}</p>
                </div>
              ))}
            </div>
          </Card>
          </Reveal>
        </header>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Nilai Kerja"
              title="Standar yang kami pegang di setiap proyek"
              description="Kami menyukai proses yang sederhana namun disiplin. Lebih mudah dikelola, lebih mudah diaudit, dan hasilnya konsisten."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Keselamatan & kualitas",
                desc: "K3, checklist, dan quality mindset yang konsisten sejak awal.",
              },
              {
                title: "Transparansi progres",
                desc: "Update status, foto temuan, dan catatan perubahan bila ada revisi.",
              },
              {
                title: "Dokumentasi rapi",
                desc: "Label, panel schedule, as-built, dan handover yang tertib.",
              },
              {
                title: "Berorientasi operasional",
                desc: "Tujuannya jelas: sistem lebih stabil dan mudah dirawat.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} as="div" delayMs={60 + idx * 60}>
                <Card interactive className="p-6">
                  <h3 className="type-h3 text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Alur Kerja"
              title="Langkah yang jelas, dari awal sampai serah-terima"
              description="Formatnya bisa menyesuaikan proyek Anda. Namun, inti prosesnya kami jaga agar rapi dan bisa dipertanggungjawabkan."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal as="div" className="lg:col-span-7" delayMs={80}>
              <Card interactive className="p-7">
              <ol className="space-y-5">
                {[
                  {
                    t: "1. Discovery & survey",
                    d: "Memahami kebutuhan, kondisi eksisting, dan risiko lapangan.",
                  },
                  {
                    t: "2. Rencana teknis",
                    d: "Scope, metode kerja, dan output dokumen disepakati sejak awal.",
                  },
                  {
                    t: "3. Eksekusi & kontrol kualitas",
                    d: "Pekerjaan dilakukan dengan checklist, labeling, dan koordinasi disiplin.",
                  },
                  {
                    t: "4. Testing / commissioning",
                    d: "Uji fungsi, simulasi kondisi, dan perbaikan temuan sampai baseline jelas.",
                  },
                  {
                    t: "5. Handover & dokumentasi",
                    d: "Serah-terima disertai as-built, catatan perubahan, dan rekomendasi maintenance.",
                  },
                ].map((item) => (
                  <li key={item.t} className="grid gap-1">
                    <p className="font-medium text-text">{item.t}</p>
                    <p className="text-sm leading-7 text-muted">{item.d}</p>
                  </li>
                ))}
              </ol>
            </Card>
            </Reveal>
            <Reveal as="div" className="lg:col-span-5" delayMs={140}>
              <Card interactive className="p-7">
              <h3 className="type-h3 text-text">
                Fokus yang sering kami tangani
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                Kombinasi kebutuhan berbeda di tiap lokasi. Kami biasa mulai dari
                audit ringan, lalu menyusun prioritas tindakan yang realistis.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                {[
                  "Perapihan dan standardisasi panel / instalasi.",
                  "Program preventive maintenance berbasis checklist.",
                  "Monitoring energi dan integrasi sensor untuk Smart Building.",
                  "Koordinasi desain & gambar kerja untuk renovasi/upgrade.",
                ].map((t) => (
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
      </Container>
    </div>
  );
}

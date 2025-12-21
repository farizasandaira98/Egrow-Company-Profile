import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak Kami",
  description:
    "Hubungi Ergrow Technology Solutions untuk kebutuhan MEP, Maintenance, IoT / Smart Building, serta Desain & Engineering. Konsultasi awal untuk menyusun scope yang realistis.",
};

export default function ContactPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-12">
        <Reveal as="header" className="space-y-5">
          <Badge>Kontak</Badge>
          <h1 className="type-h1 text-text">
            Ceritakan kebutuhan Anda—kami bantu susun langkahnya
          </h1>
          <p className="type-body max-w-3xl text-muted">
            Untuk mempercepat diskusi, Anda bisa menuliskan lokasi proyek, kondisi
            eksisting, target, dan timeline. Jika belum ada, tidak masalah—kita
            mulai dari audit ringan dulu.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal as="div" className="lg:col-span-5" delayMs={80}>
            <Card className="p-7">
            <h2 className="type-h3 text-text">
              Informasi perusahaan
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              {site.contact.address}
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="rounded-2xl border border-border bg-surface-2/70 p-4">
                <p className="type-caption font-semibold text-muted">Email</p>
                <a
                  className="mt-1 block font-medium text-text underline decoration-border hover:decoration-[color:var(--ring)]"
                  href={`mailto:${site.contact.email}`}
                >
                  {site.contact.email}
                </a>
              </div>
              <div className="rounded-2xl border border-border bg-surface-2/70 p-4">
                <p className="type-caption font-semibold text-muted">Telepon</p>
                <a
                  className="mt-1 block font-medium text-text underline decoration-border hover:decoration-[color:var(--ring)]"
                  href={`tel:${site.contact.phone}`}
                >
                  {site.contact.phone}
                </a>
              </div>
              <div className="rounded-2xl border border-border bg-surface-2/70 p-4">
                <p className="type-caption font-semibold text-muted">WhatsApp</p>
                <a
                  className="mt-1 block font-medium text-text underline decoration-border hover:decoration-[color:var(--ring)]"
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/layanan" variant="secondary" size="sm">
                Lihat Layanan
              </ButtonLink>
              <ButtonLink href="/portofolio" variant="secondary" size="sm">
                Lihat Portofolio
              </ButtonLink>
            </div>
          </Card>
          </Reveal>

          <Reveal as="div" className="lg:col-span-7" delayMs={140}>
            <Card className="p-7">
            <h2 className="type-h3 text-text">
              Form kontak
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              Kami merespons secepatnya pada jam kerja. Untuk kebutuhan mendesak,
              silakan gunakan WhatsApp.
            </p>
            <ContactForm className="mt-6" />
          </Card>
          </Reveal>
        </div>

        <Reveal as="div" delayMs={100}>
          <Card className="overflow-hidden p-0">
          <div className="relative grid gap-0 lg:grid-cols-12">
            <div className="p-7 lg:col-span-5">
              <h2 className="type-h3 text-text">
                Map (placeholder)
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Untuk versi production, bagian ini bisa diganti dengan embedded
                map sesuai alamat kantor atau lokasi operasional.
              </p>
            </div>
            <div className="relative min-h-64 border-t border-border lg:col-span-7 lg:border-l lg:border-t-0">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-surface to-accent/12" />
              <div className="absolute inset-0 opacity-70 [background:linear-gradient(to_right,color-mix(in_srgb,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_45%,transparent)_1px,transparent_1px)] [background-size:44px_44px]" />
              <div className="absolute inset-0 grid place-items-center p-10 text-center">
                <p className="max-w-sm text-sm leading-7 text-muted">
                  Embedded map di sini (Google Maps / Mapbox). Pastikan warna dan
                  kontras tetap nyaman di dark mode.
                </p>
              </div>
            </div>
          </div>
        </Card>
        </Reveal>
      </Container>
    </div>
  );
}

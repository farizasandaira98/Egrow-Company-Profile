import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { projects } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Portofolio proyek Ergrow Technology Solutions: MEP, Maintenance, IoT / Smart Building, dan Engineering. Tampilkan scope, lokasi, layanan, serta tahun proyek.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-12">
        <Reveal as="header" className="space-y-5">
          <Badge>Portofolio</Badge>
          <h1 className="type-h1 text-text">
            Proyek yang rapi terlihat dari detailnya
          </h1>
          <p className="type-body max-w-3xl text-muted">
            Di sini Anda bisa menampilkan portofolio berdasarkan kategori
            layanan: MEP, Maintenance, IoT, atau Engineering. Setiap proyek
            memiliki ringkasan scope, lokasi, dan tahun.
          </p>
        </Reveal>

        <section className="space-y-8">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Filter"
              title="Jelajahi berdasarkan kategori layanan"
              description="Gunakan filter untuk menampilkan proyek yang paling relevan dengan kebutuhan Anda."
            />
          </Reveal>
          <PortfolioExplorer projects={projects} />
        </section>
      </Container>
    </div>
  );
}

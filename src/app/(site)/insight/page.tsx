import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InsightExplorer } from "@/components/insight/InsightExplorer";
import { posts } from "@/lib/data/posts";

export const metadata: Metadata = {
  title: "Artikel / Insight",
  description:
    "Insight seputar MEP, Maintenance, IoT, Smart Building, dan Engineering—ditulis untuk tim facility dan engineering agar keputusan di lapangan lebih cepat dan rapi.",
};

export default function InsightPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-12">
        <Reveal as="header" className="space-y-5">
          <Badge>Artikel / Insight</Badge>
          <h1 className="type-h1 text-text">
            Catatan praktis dari sisi lapangan dan engineering
          </h1>
          <p className="type-body max-w-3xl text-muted">
            Kami menulis topik yang sering muncul di proyek: preventive
            maintenance, commissioning, panel schedule, hingga penerapan IoT
            untuk Smart Building. Harapannya: lebih banyak keputusan cepat, lebih
            sedikit trial-and-error.
          </p>
        </Reveal>

        <section className="space-y-8">
          <Reveal as="div">
            <SectionHeading
              eyebrow="Browse"
              title="Cari dan filter artikel"
              description="Gunakan pencarian dan filter kategori untuk menemukan insight yang paling relevan."
            />
          </Reveal>
          <InsightExplorer posts={posts} />
        </section>
      </Container>
    </div>
  );
}

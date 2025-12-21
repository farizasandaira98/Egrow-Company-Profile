import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";

export default function NotFound() {
  return (
    <div className="pt-14 sm:pt-20">
      <Container>
        <Reveal as="div">
          <Card className="p-8 sm:p-10">
            <p className="type-caption font-semibold text-muted">404</p>
            <h1 className="mt-3 type-h2 text-text">Halaman tidak ditemukan</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              Link yang Anda buka mungkin sudah dipindah, dihapus, atau memang
              belum tersedia. Kembali ke beranda atau jelajahi layanan dan
              portofolio.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/" variant="primary" size="lg">
                Kembali ke Beranda
              </ButtonLink>
              <ButtonLink href="/layanan" variant="secondary" size="lg">
                Lihat Layanan
              </ButtonLink>
              <ButtonLink href="/portofolio" variant="secondary" size="lg">
                Lihat Portofolio
              </ButtonLink>
            </div>
          </Card>
        </Reveal>
      </Container>
    </div>
  );
}

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-surface/40">
      <Container className="grid gap-10 py-14 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <Logo />
          <p className="max-w-md text-sm leading-7 text-muted">
            {site.description} Fokus kami sederhana: kerja rapi, komunikasi jelas,
            dan hasil yang bisa dipertanggungjawabkan.
          </p>
          <div className="text-sm text-muted">
            <p>{site.contact.address}</p>
            <p className="mt-2">
              <a className="underline hover:text-text" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <span className="mx-2 text-border">•</span>
              <a className="underline hover:text-text" href={`tel:${site.contact.phone}`}>
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="grid gap-10 md:col-span-7 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-text">Menu</p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link className="hover:text-text" href="/tentang-kami">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/layanan">
                  Layanan
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/portofolio">
                  Portofolio
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/insight">
                  Artikel / Insight
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/kontak">
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-text">Layanan</p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link className="hover:text-text" href="/layanan/mep">
                  MEP
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-text"
                  href="/layanan/reparasi-maintenance"
                >
                  Reparasi & Maintenance
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/layanan/iot">
                  Internet of Things (IoT)
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-text"
                  href="/layanan/desain-engineering"
                >
                  Desain & Engineering
                </Link>
              </li>
              <li>
                <Link className="hover:text-text" href="/admin">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-border/70">
        <Container className="flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. Semua hak dilindungi.
          </p>
          <p className="text-muted/80">
            Dibuat untuk kebutuhan branding & akuisisi klien B2B.
          </p>
        </Container>
      </div>
    </footer>
  );
}


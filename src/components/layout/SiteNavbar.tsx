"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { NavLink } from "@/components/layout/NavLink";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m7 10 5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const serviceLinks = [
  { href: "/layanan/mep", label: "MEP" },
  { href: "/layanan/reparasi-maintenance", label: "Reparasi & Maintenance" },
  { href: "/layanan/iot", label: "Internet of Things (IoT)" },
  { href: "/layanan/desain-engineering", label: "Desain & Engineering" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "border-b border-transparent transition-colors",
          isScrolled ? "border-border bg-bg/75 backdrop-blur" : "bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex">
              <NavLink href="/" exact>
                Beranda
              </NavLink>
              <NavLink href="/tentang-kami">Tentang Kami</NavLink>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text",
                    "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gradient-to-r after:from-primary after:to-accent after:opacity-0 after:transition-opacity",
                    servicesOpen || pathname.startsWith("/layanan")
                      ? "text-text after:opacity-80"
                      : "",
                  )}
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                >
                  Layanan
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      servicesOpen ? "rotate-180" : "rotate-0",
                    )}
                  />
                </button>
                {servicesOpen ? (
                  <div
                    role="menu"
                    className="modal-panel absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-surface/90 shadow-[0_18px_70px_rgba(11,18,32,0.22)] backdrop-blur"
                  >
                    <div className="p-2">
                      {serviceLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-text",
                            pathname === item.href ? "bg-surface-2 text-text" : "",
                          )}
                          onClick={() => setServicesOpen(false)}
                        >
                          <span>{item.label}</span>
                          <span className="text-xs text-muted/70">Detail</span>
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-border px-4 py-3 text-xs text-muted">
                      Butuh scope khusus?{" "}
                      <Link className="underline hover:text-text" href="/kontak">
                        Konsultasi dulu
                      </Link>
                      .
                    </div>
                  </div>
                ) : null}
              </div>

              <NavLink href="/portofolio">Portofolio</NavLink>
              <NavLink href="/klien-mitra">Klien & Mitra</NavLink>
              <NavLink href="/insight">Artikel / Insight</NavLink>
              <NavLink href="/kontak">Kontak Kami</NavLink>
              <NavLink href="/admin">Admin</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            <ButtonLink
              href="/kontak"
              variant="primary"
              size="sm"
              className="hidden lg:inline-flex"
            >
              Hubungi Kami
            </ButtonLink>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/60 text-text shadow-sm backdrop-blur transition-colors hover:bg-surface lg:hidden"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden">
          <div className="border-b border-border bg-bg/80 backdrop-blur">
            <Container className="py-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-text">Menu</p>
                <ThemeToggle />
              </div>

              <div className="mt-4 grid gap-1">
                <NavLink href="/" exact onClick={() => setMobileOpen(false)}>
                  Beranda
                </NavLink>
                <NavLink href="/tentang-kami" onClick={() => setMobileOpen(false)}>
                  Tentang Kami
                </NavLink>

                <button
                  type="button"
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-text",
                    pathname.startsWith("/layanan") ? "bg-surface-2 text-text" : "",
                  )}
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                >
                  <span>Layanan</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      servicesOpen ? "rotate-180" : "rotate-0",
                    )}
                  />
                </button>

                {servicesOpen ? (
                  <div className="mt-1 grid gap-1 rounded-2xl border border-border bg-surface/70 p-2">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-xl px-3 py-2 text-sm text-muted hover:bg-surface hover:text-text"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}

                <NavLink href="/portofolio" onClick={() => setMobileOpen(false)}>
                  Portofolio
                </NavLink>
                <NavLink href="/klien-mitra" onClick={() => setMobileOpen(false)}>
                  Klien & Mitra
                </NavLink>
                <NavLink href="/insight" onClick={() => setMobileOpen(false)}>
                  Artikel / Insight
                </NavLink>
                <NavLink href="/kontak" onClick={() => setMobileOpen(false)}>
                  Kontak Kami
                </NavLink>
                <NavLink href="/admin" onClick={() => setMobileOpen(false)}>
                  Admin Panel
                </NavLink>
              </div>

              <div className="mt-4 flex gap-2">
                <ButtonLink
                  href="/kontak"
                  variant="primary"
                  size="sm"
                  className="w-full"
                >
                  Hubungi Kami
                </ButtonLink>
                <ButtonLink
                  href="/portofolio"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  Lihat Portofolio
                </ButtonLink>
              </div>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  );
}

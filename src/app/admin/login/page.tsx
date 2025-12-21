"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { adminLogin, defaultAdminRoute, getAdminUser, isAdminAuthed } from "@/lib/admin/auth";

export default function AdminLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = React.useState(false);
  const [forgotEmail, setForgotEmail] = React.useState("");

  React.useEffect(() => {
    if (!isAdminAuthed()) return;
    const role = getAdminUser()?.role ?? "super_admin";
    router.replace(defaultAdminRoute(role));
  }, [router]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const ok = adminLogin(email.trim(), password);
    if (!ok) {
      setError("Email atau password salah, atau akun tidak aktif.");
      return;
    }
    const role = getAdminUser()?.role ?? "super_admin";
    router.replace(defaultAdminRoute(role));
  };

  return (
    <div className="min-h-screen bg-bg px-5 py-16 text-text sm:px-6">
      <div className="mx-auto w-full max-w-md space-y-8">
        <div className="flex items-center justify-center">
          <Logo />
        </div>

        <div className="rounded-3xl border border-border bg-surface/80 p-7 shadow-[0_18px_60px_rgba(11,18,32,0.16)] backdrop-blur">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Admin Login
          </h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            Masuk untuk mengelola konten, portofolio, dan pengaturan website.
            Untuk production, ganti autentikasi demo ini dengan sistem yang aman.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                inputMode="email"
                placeholder="admin@ergrow.id"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>

            {error ? <p className="text-sm text-danger">{error}</p> : null}

            <Button type="submit" className="w-full">
              Masuk
            </Button>
          </form>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              className="text-sm text-muted underline decoration-border hover:text-text"
              onClick={() => {
                setForgotEmail(email.trim());
                setForgotOpen(true);
              }}
            >
              Lupa password?
            </button>
            <p className="text-xs text-muted">UI demo</p>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface-2/60 p-4 text-xs text-muted">
            <p className="font-medium text-text">Demo credentials</p>
            <div className="mt-2 grid gap-2">
              <p>
                Super Admin:{" "}
                <span className="font-mono text-text">admin@ergrow.id</span> •{" "}
                <span className="font-mono text-text">Admin123!</span>
              </p>
              <p>
                Editor:{" "}
                <span className="font-mono text-text">editor@ergrow.id</span> •{" "}
                <span className="font-mono text-text">Editor123!</span>
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-muted">
            <Link className="underline hover:text-text" href="/">
              Kembali ke website
            </Link>
          </p>
        </div>
      </div>

      <Modal
        open={forgotOpen}
        title="Lupa Password"
        description="Masukkan email. Pada versi production, sistem akan mengirim link reset password."
        onClose={() => setForgotOpen(false)}
        footer={
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setForgotOpen(false)}
            >
              Tutup
            </Button>
            <Button
              type="button"
              onClick={() => {
                setForgotOpen(false);
                toast({
                  variant: "info",
                  title: "Permintaan diterima (demo)",
                  description:
                    "Jika ini production, link reset password akan dikirim ke email Anda.",
                });
              }}
            >
              Kirim Link Reset
            </Button>
          </div>
        }
      >
        <div className="space-y-2">
          <Label htmlFor="forgot-email">Email</Label>
          <Input
            id="forgot-email"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            placeholder="nama@perusahaan.com"
            inputMode="email"
            autoComplete="email"
          />
          <p className="text-xs leading-6 text-muted">
            Demi keamanan, jangan bocorkan apakah email terdaftar atau tidak.
          </p>
        </div>
      </Modal>
    </div>
  );
}

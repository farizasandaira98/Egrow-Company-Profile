"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select, Textarea } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedLeads } from "@/lib/admin/seeds";
import { ensureStorageSeed, writeStorage } from "@/lib/admin/storage";
import type { AdminLead } from "@/lib/admin/types";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const defaultState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Nama perlu diisi.";
  if (!values.company.trim()) errors.company = "Nama perusahaan perlu diisi.";
  if (!values.email.trim()) errors.email = "Email perlu diisi.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Format email belum tepat.";
  if (!values.interest.trim()) errors.interest = "Pilih layanan yang diminati.";
  if (!values.message.trim()) errors.message = "Pesan perlu diisi.";
  return errors;
}

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function pushLead(values: FormState) {
  const now = new Date().toISOString();
  const existing = ensureStorageSeed<AdminLead[]>(adminStorageKeys.leads, seedLeads);
  const lead: AdminLead = {
    id: uuid(),
    name: values.name.trim(),
    company: values.company.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    message: values.message.trim(),
    status: "baru",
    assignedToUserId: null,
    internalNotes: values.interest ? `Kebutuhan: ${values.interest}` : "",
    createdAt: now,
    updatedAt: now,
  };

  writeStorage(adminStorageKeys.leads, [lead, ...existing]);
}

export function ContactForm({ className }: { className?: string }) {
  const { toast } = useToast();
  const [values, setValues] = React.useState<FormState>(defaultState);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success"
  >("idle");

  const whatsappUrl = React.useMemo(() => {
    const base = `https://wa.me/${site.contact.whatsapp}`;
    const text = encodeURIComponent(
      `Halo Ergrow, saya ingin konsultasi terkait ${values.interest || "kebutuhan teknis"}.\n\nNama: ${values.name || "-"}\nPerusahaan: ${values.company || "-"}\nPesan: ${values.message || "-"}`,
    );
    return `${base}?text=${text}`;
  }, [values.company, values.interest, values.message, values.name]);

  const onChange = (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [key]: e.target.value };
      setValues(next);
      if (errors[key]) setErrors({ ...errors, [key]: undefined });
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const snapshot = { ...values };
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast({
        variant: "error",
        title: "Periksa kembali form",
        description: "Ada beberapa field yang perlu dilengkapi sebelum dikirim.",
      });
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      try {
        pushLead(snapshot);
      } catch {
        // demo-only: ignore storage failures
      }
      setStatus("success");
      setValues(defaultState);
      toast({
        variant: "success",
        title: "Pesan terkirim",
        description: "Terima kasih. Tim Ergrow akan merespons secepatnya.",
      });
      window.setTimeout(() => setStatus("idle"), 3500);
    }, 650);
  };

  return (
    <form onSubmit={onSubmit} className={cn("space-y-5", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nama</Label>
          <Input
            id="name"
            value={values.name}
            onChange={onChange("name")}
            placeholder="Nama Anda"
            autoComplete="name"
          />
          {errors.name ? (
            <p className="text-xs text-danger">{errors.name}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Perusahaan</Label>
          <Input
            id="company"
            value={values.company}
            onChange={onChange("company")}
            placeholder="Nama perusahaan"
            autoComplete="organization"
          />
          {errors.company ? (
            <p className="text-xs text-danger">{errors.company}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            value={values.email}
            onChange={onChange("email")}
            placeholder="nama@perusahaan.com"
            autoComplete="email"
          />
          {errors.email ? (
            <p className="text-xs text-danger">{errors.email}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">No. Telepon (opsional)</Label>
          <Input
            id="phone"
            value={values.phone}
            onChange={onChange("phone")}
            placeholder="+62..."
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="interest">Kebutuhan</Label>
        <div className="relative">
          <Select id="interest" value={values.interest} onChange={onChange("interest")}>
            <option value="">Pilih layanan</option>
            <option value="MEP">MEP</option>
            <option value="Reparasi & Maintenance">Reparasi & Maintenance</option>
            <option value="IoT / Smart Building">IoT / Smart Building</option>
            <option value="Desain & Engineering">Desain & Engineering</option>
            <option value="Audit / Survey Awal">Audit / Survey Awal</option>
          </Select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
            ▾
          </span>
        </div>
        {errors.interest ? (
          <p className="text-xs text-danger">{errors.interest}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Pesan</Label>
        <Textarea
          id="message"
          value={values.message}
          onChange={onChange("message")}
          placeholder="Ceritakan lokasi, kondisi eksisting, target, dan timeline (jika ada)."
        />
        {errors.message ? (
          <p className="text-xs text-danger">{errors.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Mengirim..." : "Kirim Pesan"}
        </Button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface/70 px-5 text-sm font-medium text-text shadow-sm backdrop-blur transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-premium hover:bg-surface hover:border-[color:var(--ring)] hover:shadow-[0_16px_50px_rgba(11,18,32,0.10)] active:translate-y-[1px]"
        >
          WhatsApp
        </a>
        {status === "success" ? (
          <p className="text-sm text-success">
            Pesan terkirim. Tim kami akan merespons secepatnya.
          </p>
        ) : (
          <p className="text-sm text-muted">
            Kirim form atau langsung chat WhatsApp—mana yang lebih nyaman.
          </p>
        )}
      </div>
    </form>
  );
}

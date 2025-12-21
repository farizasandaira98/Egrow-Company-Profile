"use client";

import Link from "next/link";
import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/data/portfolio";

const allLabel = "Semua";

export function PortfolioExplorer({ projects }: { projects: Project[] }) {
  const categories = React.useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return [allLabel, ...Array.from(set)];
  }, [projects]);

  const [active, setActive] = React.useState<string>(allLabel);

  const filtered = React.useMemo(() => {
    if (active === allLabel) return projects;
    return projects.filter((p) => p.category === active);
  }, [active, projects]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={cn(
              "inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors",
              active === c
                ? "border-[color:var(--ring)] bg-surface text-text"
                : "bg-surface/60 text-muted hover:bg-surface-2 hover:text-text",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Link key={p.slug} href={`/portofolio/${p.slug}`} className="group">
            <Card interactive className="h-full overflow-hidden">
              <div className="relative h-40 bg-gradient-to-br from-primary/15 via-surface-2 to-accent/15">
                <div className="absolute inset-0 opacity-70 [background:linear-gradient(to_right,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:40px_40px]" />
                <div className="absolute left-5 top-5">
                  <Badge className="bg-surface/80 text-text">{p.category}</Badge>
                </div>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-lg font-semibold tracking-tight text-text group-hover:text-primary">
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
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Belum ada proyek untuk kategori ini"
          description="Jika Anda sedang menyiapkan portofolio, mulai dari 3–5 proyek paling representatif dengan scope yang jelas."
        />
      ) : null}
    </div>
  );
}

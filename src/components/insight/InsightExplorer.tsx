"use client";

import Link from "next/link";
import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import type { Post, PostCategory } from "@/lib/data/posts";

const allLabel = "Semua";

export function InsightExplorer({ posts }: { posts: Post[] }) {
  const categories = React.useMemo(() => {
    const set = new Set<PostCategory>(posts.map((p) => p.category));
    return [allLabel, ...Array.from(set)];
  }, [posts]);

  const [active, setActive] = React.useState<string>(allLabel);
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCategory = active === allLabel || p.category === active;
      const matchesQuery =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [active, posts, query]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel (mis. maintenance, commissioning, smart building)"
            aria-label="Cari artikel"
          />
        </div>
        <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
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
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Link key={p.slug} href={`/insight/${p.slug}`} className="group">
            <Card interactive className="h-full overflow-hidden">
              <div className="relative h-40 bg-gradient-to-br from-primary/15 via-surface-2 to-accent/15">
                <div className="absolute inset-0 opacity-70 [background:linear-gradient(to_right,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_40%,transparent)_1px,transparent_1px)] [background-size:40px_40px]" />
                <div className="absolute left-5 top-5 flex gap-2">
                  <Badge className="bg-surface/80 text-text">{p.category}</Badge>
                  <Badge>{p.readingMinutes} menit</Badge>
                </div>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-lg font-semibold tracking-tight text-text group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="text-sm leading-7 text-muted">{p.excerpt}</p>
                <p className="flex items-center justify-between text-xs text-muted">
                  <span>{new Date(p.date).toLocaleDateString("id-ID")}</span>
                  <span className="font-medium text-text">Baca</span>
                </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Artikel tidak ditemukan"
          description="Coba ganti kata kunci atau pilih kategori lain. Anda juga bisa mulai menulis insight dari kasus yang sering muncul di lapangan."
        />
      ) : null}
    </div>
  );
}

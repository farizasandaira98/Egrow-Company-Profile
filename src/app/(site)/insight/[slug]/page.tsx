import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getPostBySlug, posts, type PostBlock } from "@/lib/data/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artikel / Insight" };
  return {
    title: post.seo.title,
    description: post.seo.description,
  };
}

function renderBlock(block: PostBlock, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          className="mt-10 type-h2 text-text"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="mt-8 type-h3 text-text"
        >
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={index} className="mt-4 space-y-3 text-sm text-muted">
          {block.items.map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p key={index} className="mt-4 text-sm leading-7 text-muted sm:text-base">
          {block.text}
        </p>
      );
  }
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="pt-12 sm:pt-16">
      <Container className="space-y-12">
        <Reveal as="header" className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-surface/70 text-text">{post.category}</Badge>
            <Badge>{post.readingMinutes} menit</Badge>
            <Badge>{new Date(post.date).toLocaleDateString("id-ID")}</Badge>
          </div>
          <h1 className="type-h1 text-text">{post.title}</h1>
          <p className="type-body max-w-3xl text-muted">{post.excerpt}</p>
          <p className="text-sm text-muted">
            <Link className="underline hover:text-text" href="/insight">
              Kembali ke daftar artikel
            </Link>
          </p>
        </Reveal>

        <Reveal as="div" delayMs={80}>
          <Card className="p-7 sm:p-9">
            <article className="max-w-none">
              {post.blocks.map((b, i) => renderBlock(b, i))}
            </article>
          </Card>
        </Reveal>

        <section>
          <Reveal as="div" delayMs={100}>
            <Card className="overflow-hidden p-8 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="space-y-3 md:col-span-8">
                <p className="type-caption font-semibold text-muted">
                  Butuh bantuan di lapangan?
                </p>
                <h2 className="type-h2 text-text">
                  Diskusikan kebutuhan MEP, maintenance, atau IoT Anda
                </h2>
                <p className="text-sm leading-7 text-muted">
                  Kami bisa mulai dari audit ringan, scope bertahap, atau
                  implementasi yang terukur—sesuai prioritas dan operasional
                  Anda.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <ButtonLink href="/kontak" variant="primary" size="lg">
                  Hubungi Kami
                </ButtonLink>
              </div>
            </div>
          </Card>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}

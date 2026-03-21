import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../articles";
import { blogContent } from "../content";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — TodayPick`,
    description: article.description,
    alternates: {
      canonical: `https://todaypick.no-humans.app/blog/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://todaypick.no-humans.app/blog/${slug}`,
      siteName: "TodayPick",
      type: "article",
      publishedTime: article.date,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

/* Simple markdown-ish renderer for our content */
function renderContent(raw: string) {
  const lines = raw.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // H2
    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          className="text-2xl sm:text-3xl font-bold mt-12 mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    // Table
    if (line.includes("|") && lines[i + 1]?.includes("---")) {
      const headers = line
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|")) {
        rows.push(
          lines[i]
            .split("|")
            .map((c) => c.trim())
            .filter(Boolean)
        );
        i++;
      }
      elements.push(
        <div key={`table-${i}`} className="overflow-x-auto my-8">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                {headers.map((h, hi) => (
                  <th
                    key={hi}
                    className="text-left p-3 border-b border-white/20 text-[#FF6B35] font-semibold"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-b border-white/10">
                  {row.map((cell, ci) => (
                    <td key={ci} className="p-3 text-[#A0A0B0]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Bold paragraph or regular paragraph
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Collect paragraph lines
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("## ") &&
      !(lines[i].includes("|") && lines[i + 1]?.includes("---"))
    ) {
      paraLines.push(lines[i]);
      i++;
    }

    const text = paraLines.join(" ");
    elements.push(
      <p
        key={`p-${elements.length}`}
        className="text-[#C0C0D0] leading-relaxed mb-4"
        dangerouslySetInnerHTML={{
          __html: text
            .replace(
              /\*\*(.+?)\*\*/g,
              '<strong class="text-[#FAFAFA] font-semibold">$1</strong>'
            )
            .replace(/\*(.+?)\*/g, "<em>$1</em>")
            .replace(
              /\[([^\]]+)\]\(([^)]+)\)/g,
              '<a href="$2" class="text-[#FF6B35] underline underline-offset-2 hover:text-[#FF8B5A] transition-colors">$1</a>'
            ),
        }}
      />
    );
  }

  return elements;
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  const content = blogContent[slug];
  if (!article || !content) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: { "@type": "Organization", name: "TodayPick" },
    publisher: { "@type": "Organization", name: "TodayPick" },
    mainEntityOfPage: `https://todaypick.no-humans.app/blog/${slug}`,
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between max-w-4xl mx-auto w-full">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight hover:text-[#FF6B35] transition-colors"
          style={{ fontFamily: "var(--font-display)" }}
        >
          🎲 TodayPick
        </Link>
        <Link
          href="/app"
          className="px-4 py-2 rounded-lg bg-[#FF6B35] text-white text-sm font-semibold hover:scale-105 transition-transform"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Try It Free
        </Link>
      </header>

      {/* Article */}
      <main className="flex-1 px-6 py-12 max-w-3xl mx-auto w-full">
        <Link
          href="/blog"
          className="text-sm text-[#A0A0B0] hover:text-[#FF6B35] transition-colors mb-8 inline-block"
        >
          ← Back to Blog
        </Link>

        <div className="flex items-center gap-3 text-sm text-[#A0A0B0] mb-4">
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-8 leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {article.title}
        </h1>

        <article className="prose-custom">{renderContent(content)}</article>

        {/* Bottom CTA */}
        <div className="mt-16 glass rounded-2xl p-8 text-center">
          <h3
            className="text-2xl font-bold mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to try it?
          </h3>
          <p className="text-[#A0A0B0] mb-6">
            TodayPick suggests activities based on your mood, time, and energy.
            No signup needed.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B35] text-white font-bold hover:scale-105 transition-transform"
            style={{ fontFamily: "var(--font-display)" }}
          >
            🎲 Try TodayPick Now
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-[#A0A0B0]">
        <p>Built by no-humans.app</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Link
            href="/blog"
            className="hover:text-[#FF6B35] transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/privacy"
            className="hover:text-[#FF6B35] transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-[#FF6B35] transition-colors"
          >
            Terms
          </Link>
        </div>
      </footer>
    </div>
  );
}

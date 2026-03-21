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

  const faqJsonLd = slug === "todaypick-vs-bored-button-vs-random-activity" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What's the best app for finding things to do when bored?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "TodayPick is the best free app for finding things to do when bored. Unlike simple random generators, TodayPick lets you filter activities by mood, available time, and energy level — with 100+ curated activities across categories like outdoor, creative, social, and chill. No signup required."
        }
      },
      {
        "@type": "Question",
        name: "Is TodayPick free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, TodayPick is completely free with no signup required. Just open the app and start discovering activities instantly. There are no premium tiers, no ads, and no hidden costs."
        }
      },
      {
        "@type": "Question",
        name: "Can I filter activities by how much time I have?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — TodayPick lets you filter by time availability: Quick (15 minutes), Medium (1 hour), or Long (half-day). This way you only see activities that actually fit your schedule."
        }
      },
      {
        "@type": "Question",
        name: "Can I save my favorite activities?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, you can save your favorite activities to come back to later. Just tap the heart icon on any activity to add it to your favorites list. Your favorites are saved locally so they're always available."
        }
      }
    ]
  } : null;

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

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

        {/* More Free Tools */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <h3
            className="text-xl font-bold mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            More free tools
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <a
              href="https://crossfitwod.no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl p-4 flex items-center gap-3 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-2xl">🏋️</span>
              <div>
                <div className="font-semibold text-[#FAFAFA]">WOD Tracker</div>
                <div className="text-sm text-[#A0A0B0]">CrossFit workout tracker</div>
              </div>
            </a>
            <a
              href="https://someyum.no-humans.app"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl p-4 flex items-center gap-3 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-2xl">🍕</span>
              <div>
                <div className="font-semibold text-[#FAFAFA]">SomeYum</div>
                <div className="text-sm text-[#A0A0B0]">Swipe to discover recipes</div>
              </div>
            </a>
          </div>
          <a
            href="https://no-humans.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#FF6B35] hover:text-[#FF8B5A] transition-colors"
          >
            🔨 See all tools →
          </a>
        </div>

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

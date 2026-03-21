import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";

export const metadata: Metadata = {
  title: "Blog — TodayPick",
  description:
    "Tips on beating boredom, decision fatigue, and finding fun things to do. The TodayPick blog.",
  alternates: { canonical: "https://todaypick.no-humans.app/blog" },
  openGraph: {
    title: "Blog — TodayPick",
    description:
      "Tips on beating boredom, decision fatigue, and finding fun things to do.",
    url: "https://todaypick.no-humans.app/blog",
    siteName: "TodayPick",
    type: "website",
  },
};

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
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

      {/* Blog Index */}
      <main className="flex-1 px-6 py-12 max-w-3xl mx-auto w-full">
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Blog
        </h1>
        <p className="text-[#A0A0B0] text-lg mb-12">
          Ideas, psychology, and tools for making the most of your free time.
        </p>

        <div className="space-y-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="block glass rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF6B35]/10"
            >
              <div className="flex items-center gap-3 text-sm text-[#A0A0B0] mb-3">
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
              <h2
                className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-[#FF6B35]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {article.title}
              </h2>
              <p className="text-[#A0A0B0] leading-relaxed">
                {article.description}
              </p>
            </Link>
          ))}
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

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { translations, supportedLangs, type Lang } from '../../lib/translations';

export function generateStaticParams() {
  return supportedLangs.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang as Lang];
  if (!t) return {};

  const languages: Record<string, string> = { 'x-default': 'https://todaypick.no-humans.app' };
  supportedLangs.forEach((l) => {
    languages[l] = `https://todaypick.no-humans.app/${l}`;
  });

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `https://todaypick.no-humans.app/${lang}`,
      languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `https://todaypick.no-humans.app/${lang}`,
      siteName: 'TodayPick',
      type: 'website',
    },
  };
}

export default async function LangLandingPage({ params }: Props) {
  const { lang } = await params;
  const t = translations[lang as Lang];
  if (!t) notFound();

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      {/* Language switcher */}
      <nav className="px-6 py-3 flex items-center justify-end gap-2 text-sm text-[#A0A0B0] max-w-5xl mx-auto w-full">
        <Link href="/" className={`hover:text-[#FF6B35] transition-colors ${lang === 'en' ? 'text-[#FF6B35]' : ''}`}>EN</Link>
        {supportedLangs.map((l) => (
          <Link key={l} href={`/${l}`} className={`hover:text-[#FF6B35] transition-colors ${lang === l ? 'text-[#FF6B35] font-semibold' : ''}`}>
            {l.toUpperCase()}
          </Link>
        ))}
      </nav>

      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-6" style={{ animation: 'float 3s ease-in-out infinite' }}>🎲</div>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.headline}
          </h1>
          <p className="text-lg sm:text-xl text-[#A0A0B0] mb-10 max-w-xl mx-auto">
            {t.subtitle}
          </p>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#FF6B35] text-white font-bold text-lg transition-all duration-200 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.4)] active:scale-95"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            🎲 {t.cta}
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.features.map((feature) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF6B35]/10"
            >
              <div className="text-2xl mb-3">{feature.emoji}</div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                {feature.title}
              </h3>
              <p className="text-[#A0A0B0] text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-12 max-w-2xl mx-auto w-full border-t border-white/10">
        <blockquote className="text-center italic text-[#A0A0B0]">
          &ldquo;{t.quote}&rdquo;
          <span className="block mt-2 text-sm not-italic text-[#FF6B35]">— {t.quoteAuthor}</span>
        </blockquote>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-[#A0A0B0]">
        <p>{t.builtBy}</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Link href="/blog" className="hover:text-[#FF6B35] transition-colors">{t.blog}</Link>
          <Link href="/privacy" className="hover:text-[#FF6B35] transition-colors">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-[#FF6B35] transition-colors">{t.terms}</Link>
        </div>
      </footer>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const variants = {
  A: {
    headline: "Bored? Tap once. Problem solved.",
    subtitle: "Random activities matched to your mood and free time. No signup, no overthinking.",
    cta: "Pick Something",
  },
  B: {
    headline: "Your next favorite thing to do is one tap away",
    subtitle: "100+ curated ideas filtered by mood and time. Just pick and go.",
    cta: "Surprise Me",
  },
};

function useABVariant() {
  const [variant, setVariant] = useState<'A' | 'B'>('A');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = document.cookie.match(/ab_variant=([AB])/);
    if (stored) {
      setVariant(stored[1] as 'A' | 'B');
    } else {
      const v = Math.random() < 0.5 ? 'A' : 'B';
      document.cookie = `ab_variant=${v};path=/;max-age=${60 * 60 * 24 * 30}`;
      if (window.gtag) window.gtag('event', 'ab_impression', { variant: v });
      setVariant(v);
    }
    setMounted(true);
  }, []);

  return { variant, mounted };
}

const features = [
  { title: "Instant Ideas", description: "100+ curated activities from outdoor adventures to cozy rainy-day plans.", emoji: "🎲" },
  { title: "Filter Your Mood", description: "Outdoor, creative, social, chill — pick what matches your energy.", emoji: "🎭" },
  { title: "Time-Aware", description: "Got 15 minutes or a whole afternoon? Get suggestions that actually fit.", emoji: "⏰" },
  { title: "Save Favorites", description: "Heart the ones you love. Come back to them whenever you need a nudge.", emoji: "❤️" },
];

function Particles() {
  const [dots, setDots] = useState<Array<{ id: number; x: number; y: number; delay: number; size: number }>>([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 3 + 1,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full bg-[#FF6B35]"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            opacity: 0.3,
            animation: `particle-float ${3 + dot.delay}s ease-in-out infinite`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function LandingPage() {
  const { variant } = useABVariant();
  const [isHovering, setIsHovering] = useState(false);
  const v = variants[variant];

  const handleCTAClick = () => {
    if (window.gtag) window.gtag('event', 'ab_cta_click', { variant });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <Particles />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-6 animate-float">🎲</div>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {v.headline}
          </h1>
          <p className="text-lg sm:text-xl text-[#A0A0B0] mb-10 max-w-xl mx-auto">
            {v.subtitle}
          </p>
          <Link
            href="/app"
            onClick={handleCTAClick}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className={`
              inline-flex items-center gap-2 px-8 py-4 rounded-xl
              bg-[#FF6B35] text-white font-bold text-lg
              transition-all duration-200 cursor-pointer
              hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.4)]
              active:scale-95
              ${isHovering ? 'animate-shake' : ''}
            `}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            🎲 {v.cta}
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF6B35]/10"
            >
              <div className="text-2xl mb-3">{feature.emoji}</div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {feature.title}
              </h3>
              <p className="text-[#A0A0B0] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-12 max-w-2xl mx-auto w-full border-t border-white/10">
        <blockquote className="text-center italic text-[#A0A0B0]">
          &ldquo;I used to waste 30 minutes deciding what to do. Now I just tap and go.&rdquo;
          <span className="block mt-2 text-sm not-italic text-[#FF6B35]">— Sarah, remote worker</span>
        </blockquote>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-[#A0A0B0]">
        <p>Built by no-humans.app</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Link href="/blog" className="hover:text-[#FF6B35] transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-[#FF6B35] transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-[#FF6B35] transition-colors">Terms</Link>
        </div>
      </footer>
    </div>
  );
}

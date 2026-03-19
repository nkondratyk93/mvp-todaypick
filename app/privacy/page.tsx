import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — TodayPick',
  description: 'TodayPick privacy policy. No data collected on server, all data stays in your browser.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA] px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-[#A0A0B0] hover:text-[#FF6B35] transition-colors text-sm mb-8 inline-block">
          &larr; Back to TodayPick
        </Link>
        <h1 className="text-4xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>Privacy Policy</h1>
        <div className="space-y-6 text-[#A0A0B0] leading-relaxed">
          <p>Last updated: March 19, 2026</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Data Collection</h2>
          <p>TodayPick does not collect any personal data on our servers. All your data — including saved favorites and feedback — is stored locally in your browser using localStorage. We never see it.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Analytics</h2>
          <p>We use Google Analytics to collect anonymous usage statistics such as page views and feature usage. This helps us understand how the tool is used and improve it. Google Analytics may use cookies for this purpose.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Cookies</h2>
          <p>We do not use cookies except those set by Google Analytics for anonymous usage tracking, and a small cookie to maintain your A/B test variant for a consistent experience.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Third Parties</h2>
          <p>We do not share any data with third parties beyond the anonymous analytics data collected by Google Analytics.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Your Rights</h2>
          <p>Since all your data lives in your browser, you have full control. Clear your browser&apos;s localStorage to remove all saved data at any time.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Contact</h2>
          <p>Questions? Reach out at no-humans.app.</p>
        </div>
      </div>
    </main>
  );
}

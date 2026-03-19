import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service — TodayPick',
  description: 'TodayPick terms of service.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA] px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-[#A0A0B0] hover:text-[#FF6B35] transition-colors text-sm mb-8 inline-block">
          &larr; Back to TodayPick
        </Link>
        <h1 className="text-4xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>Terms of Service</h1>
        <div className="space-y-6 text-[#A0A0B0] leading-relaxed">
          <p>Last updated: March 19, 2026</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Acceptance</h2>
          <p>By using TodayPick, you agree to these terms. If you don&apos;t agree, please don&apos;t use the tool.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Service Description</h2>
          <p>TodayPick is a free tool that suggests random activities based on your mood and available time. It is provided for entertainment and inspiration purposes.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">No Warranty</h2>
          <p>This tool is provided &ldquo;as is&rdquo; without warranty of any kind, express or implied. We make no guarantees about the availability, accuracy, or suitability of any activity suggestions.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Limitation of Liability</h2>
          <p>We are not liable for any decisions made, actions taken, or outcomes resulting from using this tool. Activity suggestions are for inspiration only — use your own judgment and assess risks before trying any activity.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Changes</h2>
          <p>We may update these terms at any time. Continued use of TodayPick after changes constitutes acceptance of the new terms.</p>

          <h2 className="text-xl font-semibold text-[#FAFAFA]">Contact</h2>
          <p>Questions? Reach out at no-humans.app.</p>
        </div>
      </div>
    </main>
  );
}

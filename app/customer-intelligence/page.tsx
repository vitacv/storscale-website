import type { Metadata } from 'next';
import { Star, Users, TrendingUp, MessageSquare, ArrowRight, CheckCircle2, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Customer Intelligence — StorScale',
  description: 'Know why tenants stay, why they leave, and how to turn reviews into a revenue advantage. Real-time review monitoring, demand signals, and tenant insights for self-storage operators.',
  keywords: 'self-storage review management, tenant retention storage, storage customer intelligence, self-storage reputation management',
  openGraph: {
    title: 'Customer Intelligence — Turn Reviews into Revenue',
    description: 'Operators who respond to reviews within 24 hours see 18% higher occupancy. StorScale makes it automatic.',
  },
};

const features = [
  {
    icon: Star,
    title: 'Review Intelligence',
    description: 'Your rating vs every competitor — updated daily. StorScale monitors Google, Yelp, and SpareFoot and surfaces themes from negative reviews so you know exactly what to fix.',
    highlight: 'Theme detection — not just star counts',
  },
  {
    icon: MessageSquare,
    title: 'Response Automation',
    description: 'Command tier: auto-generate and post on-brand responses to every review within 2 hours. Negative reviews flagged for human review before posting. Your voice, not a template.',
    highlight: 'Command tier — avg 31% review volume increase',
  },
  {
    icon: Users,
    title: 'Demand Signals',
    description: 'Google Business Profile clicks, direction requests, and call volume — trended by week. See demand spikes before they hit your occupancy. Know when to hold rates and when to push.',
    highlight: 'Forward-looking, not backward-looking',
  },
  {
    icon: BarChart3,
    title: 'Tenant Insights (PMS-Connected)',
    description: 'Average tenure, move-out reasons, unit type churn rates. Which unit sizes are churning fastest and why. Retention playbooks triggered automatically when churn risk rises.',
    highlight: 'Command tier — requires PMS integration',
  },
];

const reviewComparison = [
  { name: 'Your Facility — SNM Fairmont', rating: 4.3, count: 47, badge: 'YOU', highlight: true },
  { name: 'SROA Collinsville', rating: 4.1, count: 312, badge: 'REIT', highlight: false },
  { name: '618 Mini Storage', rating: 4.6, count: 29, badge: 'IND', highlight: false },
  { name: 'Public Storage Glen Carbon', rating: 3.9, count: 841, badge: 'REIT', highlight: false },
];

const reviewThemes = [
  { theme: 'Gate access issues', sentiment: 'negative', count: 8, action: 'Operational fix — avg 0.4★ recovery' },
  { theme: 'Clean, well-lit', sentiment: 'positive', count: 23, action: 'Feature to highlight in ads' },
  { theme: 'Rate increase frustration', sentiment: 'negative', count: 4, action: 'ECRI communication timing' },
  { theme: 'Easy move-in', sentiment: 'positive', count: 19, action: 'Use in SpareFoot listing' },
];

export default function CustomerIntelligencePage() {
  return (
    <main className="min-h-screen bg-[#0F1117]">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4" />
            Customer Intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Operators who respond to reviews
            <span className="text-orange-500 block">see 18% higher occupancy</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Every review is a signal. Every unanswered question is a missed tenant. StorScale monitors your reputation, surfaces what tenants are actually saying, and — on Command — responds automatically in your voice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              See Your Reputation Score Free →
            </Link>
            <Link
              href="/pricing"
              className="border border-gray-700 hover:border-gray-500 text-gray-300 font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Review comparison table */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-3">How your reputation stacks up</h2>
          <p className="text-gray-400 text-center mb-10">Real example — SNM Fairmont, IL</p>
          <div className="bg-[#1A1F2E] border border-gray-800 rounded-xl overflow-hidden mb-8">
            <div className="grid grid-cols-3 text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3 border-b border-gray-800">
              <span>Facility</span>
              <span>Rating</span>
              <span>Reviews</span>
            </div>
            {reviewComparison.map((row) => (
              <div
                key={row.name}
                className={`grid grid-cols-3 px-6 py-4 border-b border-gray-800 last:border-0 items-center ${
                  row.highlight ? 'bg-orange-500/5 border-l-2 border-l-orange-500' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded font-mono font-bold ${
                    row.highlight ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-300'
                  }`}>{row.badge}</span>
                  <span className={row.highlight ? 'text-white font-semibold' : 'text-gray-300'}>{row.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className={`w-4 h-4 ${row.highlight ? 'text-orange-400' : 'text-gray-500'}`} fill="currentColor" />
                  <span className={`font-bold text-lg ${row.highlight ? 'text-orange-400' : 'text-gray-300'}`}>{row.rating}</span>
                </div>
                <span className="text-gray-400">{row.count} reviews</span>
              </div>
            ))}
          </div>

          {/* Review themes */}
          <h3 className="text-lg font-semibold text-white mb-4">What your reviews are actually saying</h3>
          <div className="space-y-3">
            {reviewThemes.map((t) => (
              <div key={t.theme} className="flex items-start gap-4 bg-[#1A1F2E] border border-gray-800 rounded-xl p-4">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${t.sentiment === 'positive' ? 'bg-green-400' : 'bg-red-400'}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white font-medium">{t.theme}</span>
                    <span className="text-gray-500 text-sm">{t.count} mentions</span>
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{t.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-[#1A1F2E]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Four customer intelligence capabilities</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">From knowing where you stand to retaining tenants automatically.</p>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-[#0F1117] border border-gray-800 rounded-xl p-8 hover:border-orange-500/30 transition-colors">
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{f.title}</h3>
                <p className="text-gray-400 mb-4">{f.description}</p>
                <div className="flex items-center gap-2 text-orange-400 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  {f.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demand signals callout */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#1A1F2E] to-[#1a1428] border border-orange-800/30 rounded-2xl p-10">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs px-3 py-1.5 rounded-full mb-4">
                  Demand Signal Intelligence
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Know demand before it hits your occupancy</h3>
                <p className="text-gray-400 mb-6">
                  GBP click-throughs, direction requests, and call volume spike 2–3 weeks before occupancy moves. StorScale tracks these leading indicators weekly — so you can hold rates into demand peaks instead of discounting out of habit.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: '2–3 wks', label: 'ahead of occupancy moves' },
                    { value: '4', label: 'demand data sources' },
                    { value: 'Weekly', label: 'trend report' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-xl font-bold text-orange-400 mb-1">{s.value}</div>
                      <div className="text-xs text-gray-500">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:w-56 flex-shrink-0">
                <Link
                  href="/report"
                  className="block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-4 rounded-xl transition-colors text-center"
                >
                  See Your Demand Report →
                </Link>
                <p className="text-gray-500 text-xs text-center mt-3">Free, no credit card required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#1A1F2E] to-[#0F1117]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Find out what your customers are really saying
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Free Revenue Intelligence Report. See your review rank vs competitors, the themes in your reviews, and your demand trend — in 60 seconds.
          </p>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-5 rounded-lg transition-colors text-lg"
          >
            Get Free Report
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-gray-500 text-sm mt-4">No credit card. No sales call. Real data from your actual market.</p>
        </div>
      </section>
    </main>
  );
}

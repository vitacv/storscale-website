import type { Metadata } from 'next';
import { DollarSign, TrendingUp, Sliders, ArrowRight, ArrowUp, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pricing Intelligence — StorScale',
  description: 'Stop leaving revenue on the table. Get competitor rate comparisons, dynamic pricing recommendations, and automated existing-customer rate increases for self-storage.',
  keywords: 'self-storage pricing software, dynamic pricing storage, competitor rate comparison, existing customer rate increases storage',
  openGraph: {
    title: 'Pricing Intelligence — Capture Revenue You\'re Currently Leaving Behind',
    description: 'Operators using StorScale pricing recommendations capture 12–18% more annual revenue.',
  },
};

const features = [
  {
    icon: DollarSign,
    title: 'Rate Comparison Table',
    description: 'Your facility\'s rates pinned at the top. Every competitor below, sortable by unit size, type, climate control, availability. See exactly where you\'re priced out of the market — and by how much.',
    highlight: 'Your facility always first, always highlighted',
  },
  {
    icon: Sliders,
    title: 'Pricing Recommendations by Unit',
    description: 'Specific recommendations for each unit size: current rate, recommended rate, competitor average, projected revenue impact. "Your 10x10 at $119 should be $142 — $552/year captured."',
    highlight: 'Dollar impact on every recommendation',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Modelling Slider',
    description: 'Slide to see the revenue impact of any rate change before you make it. Churn-adjusted: we model how many tenants might leave at each price point based on market sensitivity data.',
    highlight: 'Model before you commit',
  },
  {
    icon: ArrowUp,
    title: 'ECRI — Existing Customer Rate Increases',
    description: 'Command tier: automatically identify which existing tenants are below market, generate notification letters, and schedule rate increases through your PMS. The highest-ROI action in storage.',
    highlight: 'Command tier feature — avg 12–18% revenue lift',
  },
];

const rateTableExample = [
  { facility: 'Your Facility — SNM Fairmont', rate: '$119', unit: '10×10 Standard', badge: 'YOU', highlight: true },
  { facility: 'SROA Collinsville', rate: '$83', unit: '10×10 Standard', badge: 'REIT', highlight: false },
  { facility: '618 Mini Storage', rate: 'Waitlisted', unit: '10×10 Standard', badge: 'IND', highlight: false },
  { facility: 'Public Storage Glen Carbon', rate: '$213', unit: '10×10 Standard', badge: 'REIT', highlight: false },
];

export default function PricingIntelligencePage() {
  return (
    <main className="min-h-screen bg-[#0F1117]">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm px-4 py-2 rounded-full mb-6">
            <DollarSign className="w-4 h-4" />
            Pricing Intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Operators using our pricing recs
            <span className="text-orange-500 block">capture 12–18% more revenue</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            The gap between what you charge and what your market supports is costing you money every single day. StorScale finds it, quantifies it in dollars, and tells you exactly what to change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              See Your Revenue Gap Free →
            </Link>
            <Link
              href="/calculator"
              className="border border-gray-700 hover:border-gray-500 text-gray-300 font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              Calculate Your ROI
            </Link>
          </div>
        </div>
      </section>

      {/* Rate table preview */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-3">How your rates actually compare</h2>
          <p className="text-gray-400 text-center mb-10">Real example — SNM Fairmont, IL 10×10 Standard unit</p>
          <div className="bg-[#1A1F2E] border border-gray-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3 border-b border-gray-800">
              <span>Facility</span>
              <span>Unit</span>
              <span>Monthly Rate</span>
            </div>
            {rateTableExample.map((row) => (
              <div
                key={row.facility}
                className={`grid grid-cols-3 px-6 py-4 border-b border-gray-800 last:border-0 items-center ${
                  row.highlight ? 'bg-orange-500/5 border-l-2 border-l-orange-500' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded font-mono font-bold ${
                    row.highlight ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-300'
                  }`}>{row.badge}</span>
                  <span className={row.highlight ? 'text-white font-semibold' : 'text-gray-300'}>{row.facility}</span>
                </div>
                <span className="text-gray-400 text-sm">{row.unit}</span>
                <span className={`font-bold text-lg ${row.highlight ? 'text-orange-400' : 'text-gray-300'}`}>{row.rate}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-orange-500/10 border border-orange-500/20 rounded-xl p-6 text-center">
            <p className="text-orange-300 font-semibold text-lg">
              Market average: $138. Your rate: $119. Gap: $19/unit/month.
            </p>
            <p className="text-orange-400/70 mt-2">
              With 40 units occupied: <strong className="text-orange-300">$9,120/year in uncaptured revenue</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-[#1A1F2E]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Four pricing intelligence capabilities</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">From knowing where you stand to executing rate increases automatically.</p>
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

      {/* ECRI callout */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#1A1F2E] to-[#1a1428] border border-purple-800/40 rounded-2xl p-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs px-3 py-1.5 rounded-full mb-4">
                Command Tier — $649/mo
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">ECRI: The highest-ROI thing in storage</h3>
              <p className="text-gray-400 mb-6">
                Most operators leave 15–25% of revenue on the table because they're afraid to raise rates on long-term tenants. StorScale identifies every tenant paying below market, models the revenue impact (accounting for realistic churn), generates state-compliant notification letters, and executes the increase through your PMS automatically.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '12–18%', label: 'avg revenue lift' },
                  { value: '<5%', label: 'tenant churn from increases' },
                  { value: '7 days', label: 'rec to execution (Command)' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-xl font-bold text-purple-400 mb-1">{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-56 flex-shrink-0">
              <Link
                href="/pricing"
                className="block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-4 rounded-xl transition-colors text-center"
              >
                See Command Tier →
              </Link>
              <p className="text-gray-500 text-xs text-center mt-3">90-day free trial available on Optimize</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#1A1F2E] to-[#0F1117]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Find out what you're leaving on the table
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Free Revenue Intelligence Report. Enter your address. See your revenue gap in dollars and the exact units to adjust — in 60 seconds.
          </p>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-5 rounded-lg transition-colors text-lg"
          >
            Get Free Revenue Report
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-gray-500 text-sm mt-4">No credit card. No sales call. Real data from your actual market.</p>
        </div>
      </section>
    </main>
  );
}

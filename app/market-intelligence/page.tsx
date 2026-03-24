import type { Metadata } from 'next';
import { MapPin, TrendingUp, Search, BarChart3, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Market Intelligence — StorScale',
  description: 'Know every competitor\'s rates before 9am daily. Real-time market mapping, competitor monitoring, and local search visibility for self-storage operators.',
  keywords: 'self-storage market intelligence, competitor rate monitoring, storage facility market data, local search storage',
  openGraph: {
    title: 'Market Intelligence — Know Your Market Cold',
    description: 'Monitor 11+ competitors daily. Track rates, occupancy signals, and local search position from one place.',
  },
};

const features = [
  {
    icon: MapPin,
    title: 'Competitor Rate Monitoring',
    description: 'Every competitor\'s street rates, web rates, and promos — updated every 24 hours. Know before they know you\'re watching.',
    stat: '24h',
    statLabel: 'refresh cycle',
  },
  {
    icon: Search,
    title: 'Local Search Position',
    description: 'Your Google Business Profile rank vs every competitor for "self-storage near me" and 12 related queries — by zip code.',
    stat: '#1',
    statLabel: 'is where we aim',
  },
  {
    icon: BarChart3,
    title: 'Market Share Estimates',
    description: 'Monthly occupancy signals triangulated from GBP clicks, direction requests, and SpareFoot data. Know if the market is tightening.',
    stat: '4',
    statLabel: 'data sources combined',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Rank (4 Dimensions)',
    description: 'Ranked against every competitor on Pricing, Visibility, Reviews, and Occupancy — not abstract scores, your actual position.',
    stat: 'Rank, not score',
    statLabel: 'always',
  },
];

const useCases = [
  { title: 'SROA drops 10x10 rate to $89', outcome: 'You\'re alerted by 7am. Decision made before office opens.' },
  { title: 'New competitor opens 2 miles out', outcome: 'You see their pricing structure on day one. Adjust before they steal a single tenant.' },
  { title: 'Your GBP rank drops from #2 to #4', outcome: 'Flagged in weekly report with the specific query and fix.' },
  { title: 'Market rates shift 8% in Q4', outcome: 'Revenue modelling shows your rate gap in dollars. Exact units to adjust.' },
];

export default function MarketIntelligencePage() {
  return (
    <main className="min-h-screen bg-[#0F1117]">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4" />
            Market Intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Know every competitor's rates
            <span className="text-orange-500 block">before 9am daily</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Stop flying blind. StorScale monitors 11+ competitors per market around the clock — rates, promos, GBP rank, local search position — and surfaces what matters before you even open your email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              See Your Market Report Free →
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

      {/* Stats strip */}
      <section className="border-y border-gray-800 bg-[#1A1F2E] py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '11+', label: 'competitors monitored per market' },
            { value: '24h', label: 'rate refresh cycle' },
            { value: '4', label: 'competitive dimensions tracked' },
            { value: '$0', label: 'extra cost — included in every plan' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-orange-500 mb-1">{s.value}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Everything that moves your market</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Four intelligence streams, unified. No spreadsheets. No logging into 6 different tools.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-[#1A1F2E] border border-gray-800 rounded-xl p-8 hover:border-orange-500/30 transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
                    <p className="text-gray-400">{f.description}</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-700 flex items-center gap-3">
                  <span className="text-2xl font-bold text-orange-500">{f.stat}</span>
                  <span className="text-sm text-gray-500">{f.statLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 px-6 bg-[#1A1F2E]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">What market intelligence actually does</h2>
          <p className="text-gray-400 text-center mb-16">Four real scenarios operators face every week.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((uc) => (
              <div key={uc.title} className="flex gap-4 bg-[#0F1117] border border-gray-800 rounded-xl p-6">
                <CheckCircle2 className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold mb-2">{uc.title}</div>
                  <div className="text-gray-400 text-sm">{uc.outcome}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-16">How market intelligence is delivered</h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Continuous monitoring — you do nothing',
                desc: 'StorScale crawls competitor websites, GBP listings, and SpareFoot pages for your market on a 24-hour cycle. No setup required beyond your facility address.',
                time: 'Ongoing, automated',
              },
              {
                step: '2',
                title: 'Alerts surface changes that cost you money',
                desc: 'A competitor dropping below your rate on a key unit size triggers an immediate alert — with the specific unit and the revenue impact if you don\'t respond.',
                time: 'Same day',
              },
              {
                step: '3',
                title: 'Weekly report with your competitive position',
                desc: 'Every Monday: where you rank on all 4 dimensions, what changed, what you should do. Specific actions, not generic advice.',
                time: 'Every Monday 7am',
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 items-start">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {s.step}
                </div>
                <div className="flex-1 bg-[#1A1F2E] border border-gray-800 rounded-xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-2">{s.title}</h3>
                      <p className="text-gray-400">{s.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-orange-400 text-sm whitespace-nowrap">
                      <Clock className="w-4 h-4" />
                      {s.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#1A1F2E] to-[#0F1117]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            See what your market looks like right now
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Enter your facility address. Get a free competitive snapshot — competitor rates, your GBP rank, and your estimated revenue gap — in 60 seconds.
          </p>
          <Link
            href="/report"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-10 py-5 rounded-lg transition-colors text-lg"
          >
            Get Free Market Report
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-gray-500 text-sm mt-4">No credit card. No sales call. 60 seconds.</p>
        </div>
      </section>
    </main>
  );
}

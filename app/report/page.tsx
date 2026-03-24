'use client';

import { useState } from 'react';
import { MapPin, ArrowRight, CheckCircle2, DollarSign, TrendingUp, Star } from 'lucide-react';

const reportPreviewItems = [
  {
    icon: DollarSign,
    label: 'Estimated Revenue Gap',
    value: '$16,200/yr',
    description: 'Based on 40 units × $27 avg gap × 15 units underpriced',
    locked: false,
  },
  {
    icon: TrendingUp,
    label: 'Competitive Rank',
    value: '#3 of 8',
    description: 'On pricing in your 10-mile radius',
    locked: false,
  },
  {
    icon: Star,
    label: 'Review Rank',
    value: 'Locked',
    description: 'Enter your email to see your full reputation vs competitors',
    locked: true,
  },
  {
    icon: MapPin,
    label: 'Local Search Position',
    value: 'Locked',
    description: 'Your Google rank for "self-storage near me" by zip code',
    locked: true,
  },
];

const whatYouGet = [
  'Estimated annual revenue gap in dollars — not scores',
  'Your pricing rank vs every competitor in your market',
  'Google Business Profile rank for 12 local search queries',
  'Your reputation vs competitors (Google, SpareFoot, Yelp)',
  'Which unit sizes to adjust and by how much',
  'Demand signal trend — are you heading into a peak or trough',
];

export default function ReportPage() {
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'address' | 'email' | 'preview'>('address');
  const [loading, setLoading] = useState(false);

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('preview');
    }, 1800);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep('email');
  };

  return (
    <main className="min-h-screen bg-[#0F1117]">
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm px-4 py-2 rounded-full mb-6">
              <MapPin className="w-4 h-4" />
              Free Revenue Intelligence Report
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              See exactly what your market
              <span className="text-orange-500 block">is costing you</span>
            </h1>
            <p className="text-xl text-gray-400">
              Enter your facility address. Get your revenue gap in dollars, competitive rank, and the exact units to adjust — in 60 seconds.
            </p>
          </div>

          {/* Step 1: Address */}
          {step === 'address' && (
            <div className="bg-[#1A1F2E] border border-gray-800 rounded-2xl p-8">
              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <label className="block text-white font-semibold text-lg mb-2">
                  Your facility address
                </label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. 5903 Collinsville Road, Fairmont City, IL"
                      className="w-full bg-[#0F1117] border border-gray-700 text-white placeholder-gray-500 rounded-lg pl-12 pr-4 py-4 text-lg focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !address.trim()}
                    className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg flex items-center gap-2 whitespace-nowrap"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Analysing...
                      </>
                    ) : (
                      <>
                        Get Report
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
                <p className="text-gray-500 text-sm">No credit card. No sales call. We'll never share your address.</p>
              </form>

              {/* What you get */}
              <div className="mt-8 pt-8 border-t border-gray-800">
                <p className="text-gray-400 font-medium mb-4">What's in your free report:</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {whatYouGet.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Preview + email gate */}
          {step === 'preview' && (
            <div className="space-y-6">
              {/* Revenue gap — unlocked */}
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-8 text-center">
                <p className="text-orange-400 font-medium mb-2">Your estimated revenue gap</p>
                <div className="text-5xl font-bold text-orange-400 mb-2">$16,200</div>
                <p className="text-orange-300/70">per year in uncaptured revenue</p>
                <p className="text-gray-400 text-sm mt-3">Based on 11 competitors monitored in your market</p>
              </div>

              {/* Preview cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {reportPreviewItems.map((item) => (
                  <div
                    key={item.label}
                    className={`bg-[#1A1F2E] border rounded-xl p-6 relative ${
                      item.locked ? 'border-gray-800' : 'border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 bg-orange-500/10 rounded-lg flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-orange-500" />
                      </div>
                      <span className="text-gray-400 text-sm">{item.label}</span>
                    </div>
                    {item.locked ? (
                      <div className="filter blur-sm">
                        <div className="text-2xl font-bold text-white mb-1">███████</div>
                        <p className="text-gray-500 text-sm">████████████████</p>
                      </div>
                    ) : (
                      <>
                        <div className="text-2xl font-bold text-white mb-1">{item.value}</div>
                        <p className="text-gray-500 text-sm">{item.description}</p>
                      </>
                    )}
                    {item.locked && (
                      <div className="absolute inset-0 bg-[#1A1F2E]/60 rounded-xl flex items-center justify-center">
                        <span className="text-gray-400 text-sm font-medium">Unlock with email →</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Email gate */}
              <div className="bg-[#1A1F2E] border border-gray-700 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-2">Unlock your full report</h3>
                <p className="text-gray-400 mb-6">See your reputation rank, local search position, and the exact units to adjust — plus your 90-day free trial of StorScale Optimize.</p>
                <form onSubmit={handleEmailSubmit} className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-[#0F1117] border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-4 text-lg focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!email.trim()}
                    className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg whitespace-nowrap"
                  >
                    Send Full Report →
                  </button>
                </form>
                <p className="text-gray-500 text-sm mt-3">No spam. Unsubscribe anytime. Your data is never sold.</p>
              </div>
            </div>
          )}

          {/* Confirmation */}
          {step === 'email' && (
            <div className="bg-[#1A1F2E] border border-green-500/30 rounded-2xl p-12 text-center">
              <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-3">Your report is on its way</h2>
              <p className="text-gray-400 mb-6">
                Check <span className="text-white">{email}</span> — your full Revenue Intelligence Report will arrive in the next few minutes.
              </p>
              <p className="text-gray-500 text-sm">
                While you wait: your report includes a 90-day free trial of StorScale Optimize, no credit card required.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Social proof strip */}
      {step === 'address' && (
        <section className="py-12 px-6 border-t border-gray-800">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-gray-500 text-sm mb-8">Operators using StorScale pricing recommendations</p>
            <div className="grid grid-cols-3 gap-8 text-center">
              {[
                { value: '12–18%', label: 'avg revenue lift' },
                { value: '60s', label: 'to see your revenue gap' },
                { value: '11+', label: 'competitors monitored per market' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-orange-500 mb-1">{s.value}</div>
                  <div className="text-sm text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

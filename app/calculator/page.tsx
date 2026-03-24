'use client';

import { useState } from 'react';
import { DollarSign, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const planPricing = {
  optimize: 349,
  command: 649,
  optimizeGrowth: 209,
  commandGrowth: 389,
};

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export default function CalculatorPage() {
  const [units, setUnits] = useState(75);
  const [avgRate, setAvgRate] = useState(120);
  const [occupancy, setOccupancy] = useState(85);
  const [rateGapPct, setRateGapPct] = useState(12);
  const [plan, setPlan] = useState<'optimize' | 'command'>('optimize');
  const [revenueUnder8k, setRevenueUnder8k] = useState(false);

  const monthlyRevenue = units * (occupancy / 100) * avgRate;
  const isGrowthEligible = monthlyRevenue < 8000 || units * 150 < 15000;

  const planCost = plan === 'optimize'
    ? (revenueUnder8k || isGrowthEligible ? planPricing.optimizeGrowth : planPricing.optimize)
    : (revenueUnder8k || isGrowthEligible ? planPricing.commandGrowth : planPricing.command);

  const occupiedUnits = Math.round(units * (occupancy / 100));
  const rateGapPerUnit = avgRate * (rateGapPct / 100);
  const annualRevenueGain = occupiedUnits * rateGapPerUnit * 12;
  const annualCost = planCost * 12;
  const netGain = annualRevenueGain - annualCost;
  const roi = annualCost > 0 ? Math.round((netGain / annualCost) * 100) : 0;
  const paybackDays = annualCost > 0 ? Math.round((planCost / (annualRevenueGain / 12)) * 30) : 0;

  const ecriLift = plan === 'command' ? monthlyRevenue * 0.15 * 12 : 0;
  const totalAnnualGain = annualRevenueGain + ecriLift;
  const totalNetGain = totalAnnualGain - annualCost;

  return (
    <main className="min-h-screen bg-[#0F1117]">
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm px-4 py-2 rounded-full mb-6">
              <DollarSign className="w-4 h-4" />
              ROI Calculator
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              See your StorScale
              <span className="text-orange-500 block">return in dollars</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Enter your facility details. See exactly what pricing intelligence is worth to your operation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Inputs */}
            <div className="bg-[#1A1F2E] border border-gray-800 rounded-2xl p-8 space-y-8">
              <h2 className="text-xl font-bold text-white">Your facility</h2>

              {/* Total units */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-gray-300 font-medium">Total rentable units</label>
                  <span className="text-orange-400 font-bold text-lg">{units}</span>
                </div>
                <input
                  type="range" min={20} max={500} step={5} value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>20</span><span>500</span>
                </div>
              </div>

              {/* Avg rate */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-gray-300 font-medium">Avg monthly rate per unit</label>
                  <span className="text-orange-400 font-bold text-lg">{formatCurrency(avgRate)}</span>
                </div>
                <input
                  type="range" min={50} max={350} step={5} value={avgRate}
                  onChange={(e) => setAvgRate(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>$50</span><span>$350</span>
                </div>
              </div>

              {/* Occupancy */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-gray-300 font-medium">Current occupancy</label>
                  <span className="text-orange-400 font-bold text-lg">{occupancy}%</span>
                </div>
                <input
                  type="range" min={50} max={100} step={1} value={occupancy}
                  onChange={(e) => setOccupancy(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>50%</span><span>100%</span>
                </div>
              </div>

              {/* Rate gap */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-gray-300 font-medium">Estimated rate gap vs market</label>
                  <span className="text-orange-400 font-bold text-lg">{rateGapPct}%</span>
                </div>
                <input
                  type="range" min={2} max={30} step={1} value={rateGapPct}
                  onChange={(e) => setRateGapPct(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>2% (tight market)</span><span>30% (significant gap)</span>
                </div>
                <p className="text-gray-500 text-xs mt-2">Industry average gap is 12–18%. Not sure? Get your free report to find out.</p>
              </div>

              {/* Plan selector */}
              <div>
                <label className="text-gray-300 font-medium block mb-3">StorScale plan</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['optimize', 'command'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlan(p)}
                      className={`py-3 px-4 rounded-lg border font-medium capitalize transition-colors ${
                        plan === p
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : 'border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      {p}
                      <span className="block text-sm font-normal opacity-80">
                        {formatCurrency(p === 'optimize' ? planPricing.optimize : planPricing.command)}/mo
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Growth pricing toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="growthPricing"
                  checked={revenueUnder8k || isGrowthEligible}
                  onChange={(e) => setRevenueUnder8k(e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                  disabled={isGrowthEligible}
                />
                <label htmlFor="growthPricing" className="text-gray-400 text-sm">
                  Growth pricing (under $8K/mo revenue or 15K SF)
                  {isGrowthEligible && <span className="text-orange-400 ml-2">— auto-applied</span>}
                </label>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {/* Net gain */}
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-8 text-center">
                <p className="text-orange-400 font-medium mb-2">Net annual gain</p>
                <div className="text-5xl font-bold text-orange-400 mb-2">
                  {formatCurrency(plan === 'command' ? totalNetGain : netGain)}
                </div>
                <p className="text-orange-300/70">after StorScale subscription cost</p>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    label: 'Annual revenue gain',
                    value: formatCurrency(plan === 'command' ? totalAnnualGain : annualRevenueGain),
                    sub: plan === 'command' ? 'Pricing + ECRI combined' : 'From pricing optimisation only',
                  },
                  {
                    label: 'Annual cost',
                    value: formatCurrency(annualCost),
                    sub: `${formatCurrency(planCost)}/mo × 12`,
                  },
                  {
                    label: 'ROI',
                    value: `${roi}%`,
                    sub: 'Return on StorScale spend',
                  },
                  {
                    label: 'Payback period',
                    value: `${paybackDays} days`,
                    sub: 'Time to recover subscription cost',
                  },
                ].map((m) => (
                  <div key={m.label} className="bg-[#1A1F2E] border border-gray-800 rounded-xl p-5">
                    <p className="text-gray-500 text-xs mb-1">{m.label}</p>
                    <p className="text-white font-bold text-xl mb-1">{m.value}</p>
                    <p className="text-gray-500 text-xs">{m.sub}</p>
                  </div>
                ))}
              </div>

              {/* ECRI callout */}
              {plan === 'command' && (
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
                  <p className="text-purple-400 font-medium text-sm mb-1">ECRI included in Command</p>
                  <p className="text-gray-400 text-sm">
                    Estimated <strong className="text-white">{formatCurrency(ecriLift)}/yr</strong> from existing customer rate increases (15% avg lift, modelled against your current revenue of {formatCurrency(monthlyRevenue)}/mo).
                  </p>
                </div>
              )}

              {/* Breakdown */}
              <div className="bg-[#1A1F2E] border border-gray-800 rounded-xl p-6 space-y-3">
                <p className="text-gray-400 font-medium text-sm mb-4">How this is calculated</p>
                {[
                  [`Occupied units`, `${occupiedUnits} (${units} × ${occupancy}%)`],
                  [`Rate gap per unit/mo`, `${formatCurrency(rateGapPerUnit)} (${avgRate} × ${rateGapPct}%)`],
                  [`Annual pricing gain`, `${formatCurrency(annualRevenueGain)}`],
                  ...(plan === 'command' ? [[`ECRI annual lift (15%)`, formatCurrency(ecriLift)]] : []),
                  [`StorScale cost`, `${formatCurrency(annualCost)}/yr`],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-300 font-medium">{val}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <Link
                  href="/report"
                  className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg w-full"
                >
                  Get Your Free Revenue Report
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/pricing"
                  className="flex items-center justify-center gap-2 border border-gray-700 hover:border-gray-500 text-gray-300 font-semibold px-8 py-4 rounded-lg transition-colors w-full"
                >
                  View Pricing Plans
                </Link>
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-xs justify-center pt-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                90-day free trial on Optimize — no credit card required
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

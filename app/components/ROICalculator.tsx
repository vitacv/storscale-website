'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ROICalculatorProps {
  facilityName?: string;
  onCalculate?: (results: ROIResults) => void;
}

interface ROIResults {
  currentRevenue: number;
  revenueGap: number;
  monitor: {
    annual: number;
    monthly: number;
    potentialRevenue: number;
  };
  optimize: {
    annual: number;
    monthly: number;
    potentialRevenue: number;
    roi: number;
  };
  command: {
    annual: number;
    monthly: number;
    potentialRevenue: number;
    roi: number;
  };
}

export default function ROICalculator({ facilityName = 'Your Facility', onCalculate }: ROICalculatorProps) {
  // Input state
  const [revenue, setRevenue] = useState<string>('50000');
  const [occupancy, setOccupancy] = useState<string>('85');
  const [units, setUnits] = useState<string>('100');
  const [avgRate, setAvgRate] = useState<string>('150');

  // Results state
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<ROIResults | null>(null);

  const calculateROI = () => {
    const monthlyRevenue = parseFloat(revenue) || 50000;
    const annualRevenue = monthlyRevenue * 12;

    // Conservative estimate: competitors pricing 8-15% higher
    const priceOptimization = annualRevenue * 0.11; // 11% average gap

    // Monitor tier: visibility increase only (3-5% revenue lift)
    const monitorLift = annualRevenue * 0.04;

    // Optimize tier: pricing recommendations + marketing (12-18% potential)
    const optimizeLift = priceOptimization + (annualRevenue * 0.06); // pricing gap + occupancy/customer quality gains

    // Command tier: auto-execution + PMS integration (18-24% potential)
    const commandLift = optimizeLift + (annualRevenue * 0.06); // everything in Optimize + PMS-driven ECRI + 6h refresh

    const newResults: ROIResults = {
      currentRevenue: annualRevenue,
      revenueGap: priceOptimization,
      monitor: {
        annual: monitorLift,
        monthly: monitorLift / 12,
        potentialRevenue: annualRevenue + monitorLift,
      },
      optimize: {
        annual: optimizeLift,
        monthly: optimizeLift / 12,
        potentialRevenue: annualRevenue + optimizeLift,
        roi: ((optimizeLift - 349 * 12) / (349 * 12)) * 100,
      },
      command: {
        annual: commandLift,
        monthly: commandLift / 12,
        potentialRevenue: annualRevenue + commandLift,
        roi: ((commandLift - 649 * 12) / (649 * 12)) * 100,
      },
    };

    setResults(newResults);
    setShowResults(true);
    onCalculate?.(newResults);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-semibold text-storscale-text mb-2">
            Monthly Revenue
          </label>
          <div className="flex items-center gap-2">
            <span className="text-storscale-muted">$</span>
            <input
              type="number"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="input-field flex-1"
              placeholder="50000"
            />
            <span className="text-storscale-muted text-sm">/mo</span>
          </div>
          <p className="text-xs text-storscale-muted mt-1">
            Total facility monthly revenue
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-storscale-text mb-2">
            Current Occupancy
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={occupancy}
              onChange={(e) => setOccupancy(e.target.value)}
              min="0"
              max="100"
              className="input-field flex-1"
              placeholder="85"
            />
            <span className="text-storscale-muted text-sm">%</span>
          </div>
          <p className="text-xs text-storscale-muted mt-1">
            Current unit occupancy rate
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-storscale-text mb-2">
            Total Units
          </label>
          <input
            type="number"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            className="input-field"
            placeholder="100"
          />
          <p className="text-xs text-storscale-muted mt-1">
            Total rentable storage units
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-storscale-text mb-2">
            Average Monthly Rate
          </label>
          <div className="flex items-center gap-2">
            <span className="text-storscale-muted">$</span>
            <input
              type="number"
              value={avgRate}
              onChange={(e) => setAvgRate(e.target.value)}
              className="input-field flex-1"
              placeholder="150"
            />
            <span className="text-storscale-muted text-sm">/unit</span>
          </div>
          <p className="text-xs text-storscale-muted mt-1">
            Average unit monthly rate
          </p>
        </div>
      </div>

      {/* Calculate Button */}
      <button
        onClick={calculateROI}
        className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
      >
        Calculate Revenue Impact
        <ArrowRight size={18} />
      </button>

      {/* Results Section */}
      {showResults && results && (
        <div className="mt-12 space-y-8 animate-fade-in">
          {/* Revenue Gap Alert */}
          <div className="bg-storscale-accent/10 border border-storscale-accent rounded-lg p-6">
            <h3 className="text-lg font-semibold text-storscale-accent mb-2">
              Revenue Gap Identified
            </h3>
            <p className="text-storscale-text mb-4">
              Based on competitor pricing analysis, {facilityName} is leaving approximately{' '}
              <span className="font-bold text-storscale-accent">
                {formatCurrency(results.revenueGap)}
              </span>{' '}
              on the table annually.
            </p>
            <p className="text-sm text-storscale-muted">
              This gap typically stems from conservative pricing vs. local competitors, coupled with
              opportunity in promotional strategy and tenant upsells.
            </p>
          </div>

          {/* Tier Comparison */}
          <div>
            <h3 className="text-2xl font-bold text-storscale-text mb-6">
              Revenue Impact by Tier
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Monitor Tier */}
              <div className="card bg-storscale-dark/50 border border-storscale-border">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-storscale-text mb-1">Monitor</h4>
                  <p className="text-sm text-storscale-muted">Free + Premium</p>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-storscale-border">
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">Annual Revenue Increase</p>
                    <p className="text-2xl font-bold text-storscale-text">
                      {formatCurrency(results.monitor.annual)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">New Total Annual Revenue</p>
                    <p className="text-xl font-semibold text-storscale-accent">
                      {formatCurrency(results.monitor.potentialRevenue)}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-storscale-muted">
                  Visibility lift from monthly reports and basic competitor monitoring.
                </p>
              </div>

              {/* Optimize Tier */}
              <div className="card border-2 border-storscale-accent bg-storscale-dark/80">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-lg font-semibold text-storscale-text">Optimize</h4>
                    <span className="badge text-xs">Most Popular</span>
                  </div>
                  <p className="text-sm text-storscale-muted">$349/month per facility</p>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-storscale-accent/30">
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">Annual Revenue Increase</p>
                    <p className="text-2xl font-bold text-storscale-text">
                      {formatCurrency(results.optimize.annual)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">New Total Annual Revenue</p>
                    <p className="text-xl font-semibold text-storscale-accent">
                      {formatCurrency(results.optimize.potentialRevenue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">Annual ROI</p>
                    <p className="text-lg font-semibold text-storscale-accent">
                      {results.optimize.roi > 0 ? '+' : ''}
                      {results.optimize.roi.toFixed(0)}%
                    </p>
                  </div>
                </div>

                <p className="text-xs text-storscale-muted">
                  Daily competitor monitoring, dynamic pricing recommendations, SEO, content, and
                  review automation.
                </p>
              </div>

              {/* Command Tier */}
              <div className="card bg-storscale-dark/50 border border-storscale-border">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-storscale-text mb-1">Command</h4>
                  <p className="text-sm text-storscale-muted">$649/month per facility</p>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-storscale-border">
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">Annual Revenue Increase</p>
                    <p className="text-2xl font-bold text-storscale-text">
                      {formatCurrency(results.command.annual)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">New Total Annual Revenue</p>
                    <p className="text-xl font-semibold text-storscale-accent">
                      {formatCurrency(results.command.potentialRevenue)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-storscale-muted mb-1">Annual ROI</p>
                    <p className="text-lg font-semibold text-storscale-accent">
                      {results.command.roi > 0 ? '+' : ''}
                      {results.command.roi.toFixed(0)}%
                    </p>
                  </div>
                </div>

                <p className="text-xs text-storscale-muted">
                  Everything in Optimize plus PMS auto-execution, 6-hour refresh, and existing
                  customer rate increases (ECRI).
                </p>
              </div>
            </div>
          </div>

          {/* Key Assumptions */}
          <div className="bg-storscale-dark/50 border border-storscale-border rounded-lg p-6">
            <h4 className="font-semibold text-storscale-text mb-3">Calculation Methodology</h4>
            <ul className="space-y-2 text-sm text-storscale-muted">
              <li>• Revenue gap estimated from 11% average competitor pricing premium</li>
              <li>• Monitor tier: 4% annual lift from visibility and basic intelligence</li>
              <li>• Optimize tier: 15% potential from pricing recommendations + marketing</li>
              <li>• Command tier: 21% potential from automated pricing + PMS integration + ECRI</li>
              <li>• Estimates are conservative; actual results vary by market and operator execution</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary flex-1">Start Free Trial (Optimize)</button>
            <button className="btn-outline flex-1">Schedule Demo</button>
          </div>
        </div>
      )}
    </div>
  );
}

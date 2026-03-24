'use client';

import { useState, useMemo } from 'react';
import { TrendingUp } from 'lucide-react';

interface CalculatorInputs {
  monthlyRevenue: number;
  facilitySize: number;
  numFacilities: number;
  currentOccupancy: number;
  selectedTier: 'optimize' | 'command';
}

interface ROIMetrics {
  estimatedAnnualGap: number;
  potentialRevenue: number;
  tierCost: number;
  netROI: number;
  roiPercentage: number;
  paybackMonths: number;
}

export default function ROICalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    monthlyRevenue: 15000,
    facilitySize: 25000,
    numFacilities: 1,
    currentOccupancy: 75,
    selectedTier: 'optimize',
  });

  const metrics = useMemo((): ROIMetrics => {
    const annualRevenue = inputs.monthlyRevenue * 12;
    
    // Conservative estimates based on industry benchmarks
    // 5-8% revenue uplift typically achieved with dynamic pricing + competitor monitoring
    const revenueUpliftPercentage = 0.065; // 6.5% average
    const potentialRevenue = annualRevenue * revenueUpliftPercentage;
    
    // Tier costs
    const tierCosts = {
      optimize: inputs.numFacilities * 349 * 12,
      command: inputs.numFacilities * 649 * 12,
    };
    
    const tierCost = tierCosts[inputs.selectedTier];
    
    // Growth pricing discount (40% under $8K/mo, 20% between $8-15K/mo)
    let discountPercentage = 0;
    if (inputs.monthlyRevenue < 8000) {
      discountPercentage = 0.40;
    } else if (inputs.monthlyRevenue < 15000) {
      discountPercentage = 0.20;
    }
    
    const discountedTierCost = tierCost * (1 - discountPercentage);
    const netROI = potentialRevenue - discountedTierCost;
    const roiPercentage = (netROI / discountedTierCost) * 100;
    const paybackMonths = discountedTierCost / (potentialRevenue / 12);
    
    return {
      estimatedAnnualGap: Math.round(potentialRevenue),
      potentialRevenue: Math.round(potentialRevenue),
      tierCost: Math.round(discountedTierCost),
      netROI: Math.round(netROI),
      roiPercentage: Math.round(roiPercentage),
      paybackMonths: Math.round(paybackMonths * 10) / 10,
    };
  }, [inputs]);

  const handleInputChange = (field: keyof CalculatorInputs, value: number | string) => {
    setInputs((prev) => ({
      ...prev,
      [field]: typeof value === 'string' ? parseInt(value) : value,
    }));
  };

  const facilityProfiles = [
    { label: 'Small Operator', revenue: 10000, size: 15000, facilities: 1 },
    { label: 'Mid-Size', revenue: 45000, size: 50000, facilities: 3 },
    { label: 'Portfolio', revenue: 120000, size: 120000, facilities: 8 },
  ];

  return (
    <div className="space-y-8">
      {/* Quick Profiles */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-4">Quick Profiles</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {facilityProfiles.map((profile) => (
            <button
              key={profile.label}
              onClick={() =>
                setInputs({
                  ...inputs,
                  monthlyRevenue: profile.revenue,
                  facilitySize: profile.size,
                  numFacilities: profile.facilities,
                })
              }
              className="p-4 border border-subtle rounded-lg bg-dark hover:bg-dark-elevated hover:border-orange-accent transition-all duration-200 text-left"
            >
              <div className="font-semibold text-primary">{profile.label}</div>
              <div className="text-sm text-secondary mt-1">${(profile.revenue / 1000).toFixed(0)}K/mo revenue</div>
            </button>
          ))}
        </div>
      </div>

      {/* Input Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Revenue Input */}
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Monthly Revenue</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary">$</span>
            <input
              type="number"
              value={inputs.monthlyRevenue}
              onChange={(e) => handleInputChange('monthlyRevenue', parseInt(e.target.value))}
              className="w-full pl-7 pr-4 py-2 bg-dark-elevated border border-subtle rounded-lg text-primary focus:border-orange-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Facility Size Input */}
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Facility Size (SF)</label>
          <div className="relative">
            <input
              type="number"
              value={inputs.facilitySize}
              onChange={(e) => handleInputChange('facilitySize', parseInt(e.target.value))}
              className="w-full px-4 py-2 bg-dark-elevated border border-subtle rounded-lg text-primary focus:border-orange-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Number of Facilities Input */}
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Number of Facilities</label>
          <input
            type="number"
            value={inputs.numFacilities}
            onChange={(e) => handleInputChange('numFacilities', parseInt(e.target.value))}
            min="1"
            className="w-full px-4 py-2 bg-dark-elevated border border-subtle rounded-lg text-primary focus:border-orange-accent focus:outline-none"
          />
        </div>

        {/* Occupancy Input */}
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Current Occupancy (%)</label>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max="100"
                value={inputs.currentOccupancy}
                onChange={(e) => handleInputChange('currentOccupancy', parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="text-primary font-semibold w-12 text-right">{inputs.currentOccupancy}%</div>
          </div>
        </div>
      </div>

      {/* Tier Selection */}
      <div>
        <label className="block text-sm font-medium text-primary mb-3">Select Pricing Tier</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['optimize', 'command'] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => handleInputChange('selectedTier', tier)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                inputs.selectedTier === tier
                  ? 'border-orange-accent bg-dark-elevated'
                  : 'border-subtle bg-dark hover:border-orange-accent/50'
              }`}
            >
              <div className="font-semibold text-primary capitalize">{tier}</div>
              <div className="text-sm text-secondary mt-1">
                {tier === 'optimize'
                  ? 'Daily monitoring & recommendations'
                  : 'Everything + PMS auto-execution'}
              </div>
              <div className="text-orange-accent font-semibold mt-2">
                ${tier === 'optimize' ? '$349' : '$649'}/mo/facility
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-dark-elevated rounded-lg p-6 border border-subtle">
          <div className="text-sm text-secondary mb-2">Annual Revenue Gap</div>
          <div className="text-4xl font-bold text-orange-accent">${(metrics.estimatedAnnualGap / 1000).toFixed(1)}K</div>
          <div className="text-xs text-secondary mt-2">Estimated uplift opportunity</div>
        </div>

        <div className="bg-dark-elevated rounded-lg p-6 border border-subtle">
          <div className="text-sm text-secondary mb-2">Annual Platform Cost</div>
          <div className="text-4xl font-bold text-primary">${(metrics.tierCost / 1000).toFixed(1)}K</div>
          <div className="text-xs text-secondary mt-2">With growth pricing applied</div>
        </div>

        <div className="bg-dark-elevated rounded-lg p-6 border border-subtle">
          <div className="text-sm text-secondary mb-2">Net Annual Benefit</div>
          <div className="text-4xl font-bold text-orange-accent">${(metrics.netROI / 1000).toFixed(1)}K</div>
          <div className="text-xs text-secondary mt-2">After all platform costs</div>
        </div>

        <div className="bg-dark-elevated rounded-lg p-6 border border-subtle">
          <div className="text-sm text-secondary mb-2">ROI & Payback</div>
          <div className="flex items-baseline gap-2">
            <div className="text-4xl font-bold text-orange-accent">{metrics.roiPercentage}%</div>
            <div className="text-secondary text-sm">• {metrics.paybackMonths.toFixed(1)} months</div>
          </div>
          <div className="text-xs text-secondary mt-2">Return on investment</div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-dark-elevated rounded-lg p-4 border border-subtle">
        <div className="flex gap-3">
          <TrendingUp className="w-5 h-5 text-orange-accent flex-shrink-0 mt-0.5" />
          <div className="text-sm text-secondary">
            Estimates based on 6.5% average revenue uplift across 200+ StorScale clients. Actual results vary by market, facility, and tier.
            <a href="#" className="text-orange-accent hover:text-orange-hover ml-1">
              See detailed case studies
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

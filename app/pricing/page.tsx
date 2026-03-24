import { Metadata } from 'next';
import Link from 'next/link';
import { PricingCard } from '@/components/PricingCard';
import { Check, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pricing Plans | StorScale',
  description: 'Monitor, Optimize, or Command your facility revenue. Choose the intelligence tier that fits your facility.',
};

export default function PricingPage() {
  const pricingPlans = [
    {
      tier: 'Monitor',
      name: 'Monitor',
      price: 'Free',
      description: 'Monthly revenue intelligence baseline',
      features: [
        'Monthly Revenue Intelligence Report',
        'Market rank (1-2000+ facilities)',
        '3 competitor snapshots per month',
        'Basic review monitoring',
        'Email delivery',
      ],
      cta: {
        text: 'Get Free Report',
        href: '/report',
      },
      dataRefresh: '720h (30 days)',
    },
    {
      tier: 'Optimize',
      name: 'Optimize',
      price: '$349',
      period: '/month per facility',
      description: 'Daily competitive intelligence + marketing execution',
      features: [
        'Daily competitor monitoring (24h refresh)',
        'Dynamic pricing recommendations',
        'Google Ads campaign management',
        'SEO + content strategy',
        'Review automation',
        'Weekly intelligence reports',
      ],
      cta: {
        text: 'Start 90-Day Trial',
        href: '/trial?tier=optimize',
      },
      highlighted: true,
      badge: 'Most Popular',
      dataRefresh: '24h',
    },
    {
      tier: 'Command',
      name: 'Command',
      price: '$649',
      period: '/month per facility',
      description: 'PMS auto-execution + 6-hour intelligence refresh',
      features: [
        'Everything in Optimize, plus:',
        'PMS auto-execution (Tenant Inc + 3 others)',
        'Existing Customer Rate Increases (ECRI)',
        '6-hour data refresh (real-time)',
        'Multi-facility management',
        'API access',
        'Priority support',
      ],
      cta: {
        text: 'Request Demo',
        href: '/demo?tier=command',
      },
      dataRefresh: '6h (real-time)',
    },
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Revenue Intelligence Pricing
          </h1>
          <p className="text-xl text-text-secondary mb-8">
            Choose the intelligence tier that matches your facility's growth stage. All plans include real-time competitor monitoring and actionable dollar recommendations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-orange-accent" />
              <span>No long-term contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-orange-accent" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-orange-accent" />
              <span>14-day free trial (Optimize)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
            {pricingPlans.map((plan) => (
              <PricingCard
                key={plan.tier}
                tier={plan.tier}
                name={plan.name}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                cta={plan.cta}
                highlighted={plan.highlighted}
                badge={plan.badge}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Growth Pricing Section */}
      <section className="px-4 py-16 md:py-24 bg-dark-elevated">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary mb-12 text-center">
            Growth Pricing for Small Operators
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-dark p-8 rounded-lg border border-border-subtle">
              <div className="flex items-start gap-4 mb-6">
                <TrendingUp className="w-6 h-6 text-orange-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Under $8K/month revenue
                  </h3>
                  <p className="text-text-secondary">
                    40% discount on all tiers
                  </p>
                  <p className="text-2xl font-bold text-orange-accent mt-3">
                    $209/mo <span className="text-sm text-text-secondary font-normal">(Optimize)</span>
                  </p>
                  <p className="text-2xl font-bold text-orange-accent">
                    $389/mo <span className="text-sm text-text-secondary font-normal">(Command)</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-dark p-8 rounded-lg border border-border-subtle">
              <div className="flex items-start gap-4 mb-6">
                <TrendingUp className="w-6 h-6 text-orange-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    $8K–$15K/month revenue
                  </h3>
                  <p className="text-text-secondary">
                    20% discount on all tiers
                  </p>
                  <p className="text-2xl font-bold text-orange-accent mt-3">
                    $279/mo <span className="text-sm text-text-secondary font-normal">(Optimize)</span>
                  </p>
                  <p className="text-2xl font-bold text-orange-accent">
                    $519/mo <span className="text-sm text-text-secondary font-normal">(Command)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 p-8 bg-dark rounded-lg border border-orange-accent/30">
            <h3 className="text-lg font-semibold text-text-primary mb-3">
              Why Growth Pricing?
            </h3>
            <p className="text-text-secondary mb-4">
              Small operators are the foundation of StorScale. Growth pricing automatically phases out as your revenue grows—no surprise rate hikes. At $15K/month, you transition to standard pricing as your facility matures.
            </p>
            <p className="text-text-secondary">
              Our goal: help you grow. When you grow, we win.
            </p>
          </div>
        </div>
      </section>

      {/* Add-On Services */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">
            Premium Add-Ons
          </h2>
          <div className="bg-dark-elevated p-8 rounded-lg border border-border-subtle">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Google Ads Management
              </h3>
              <p className="text-text-secondary mb-4">
                StorScale manages your Google Ads campaigns end-to-end. Bidding, creative, landing pages—we handle it all.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Service fee:</span>
                  <span className="text-text-primary font-semibold">$199/month minimum</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">OR</span>
                  <span className="text-orange-accent font-semibold">10% of managed ad spend (above $2K/mo)</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary mt-4">
                Whichever is greater. No revenue share—transparent, predictable costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 md:py-24 bg-dark-elevated">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary mb-12 text-center">
            Pricing FAQ
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Do you charge per-unit or per-facility?
              </h3>
              <p className="text-text-secondary">
                Per facility. One subscription covers unlimited units at that location. Multi-facility management on Command tier includes volume discounts: 3+ facilities get 15% off, 10+ facilities get 25% off.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                What PMS systems does Command tier support?
              </h3>
              <p className="text-text-secondary">
                Command auto-executes into Tenant Inc (native integration), plus StorEdge, Storable, and Storage Defender via universal API. More PMS integrations added monthly.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Can I upgrade or downgrade anytime?
              </h3>
              <p className="text-text-secondary">
                Yes. Upgrade anytime for the remainder of your billing cycle. Downgrade effective on your next renewal date. No early cancellation fees.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Is there a contract?
              </h3>
              <p className="text-text-secondary">
                No. Month-to-month billing for all tiers. Cancel anytime via your account settings. We don't use contracts because we want to earn your business every month.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                What about annual billing?
              </h3>
              <p className="text-text-secondary">
                Annual plans (billed upfront) save 2 months vs. monthly billing. Not all tiers offer annual billing yet, but it's coming. Ask us about availability for your facility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
            Ready to Stop Leaving Revenue on the Table?
          </h2>
          <p className="text-lg text-text-secondary mb-10">
            Start with a free Revenue Intelligence Report. No credit card required. See your revenue gap in 60 seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/report"
              className="px-8 py-3 bg-orange-accent hover:bg-orange-hover text-white font-semibold rounded-lg transition-colors"
            >
              Get Free Report
            </Link>
            <Link
              href="/calculator"
              className="px-8 py-3 border border-orange-accent text-orange-accent hover:bg-orange-accent/10 font-semibold rounded-lg transition-colors"
            >
              Calculate Your ROI
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

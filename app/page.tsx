import Link from 'next/link';
import { TrendingUp, BarChart3, Users } from 'lucide-react';

export const metadata = {
  title: 'StorScale - Storage Intelligence Platform',
  description: 'Market, customer, and pricing intelligence for self-storage operators.',
};

export default function Home() {
  const stats = [
    {
      metric: '$2.3M',
      description: 'Total revenue impact across client portfolio',
      detail: '200+ facilities',
    },
    {
      metric: '6.5%',
      description: 'Average annual revenue increase',
      detail: 'Conservative baseline',
    },
    {
      metric: '72 hours',
      description: 'Time to actionable competitor intelligence',
      detail: 'From intake to recommendation',
    },
  ];

  const intelligencePillars = [
    {
      icon: BarChart3,
      title: 'Market Intelligence',
      description:
        'Real-time competitive position, local search visibility, and market mapping. Monitor 11+ competitors simultaneously. Know exactly where you stand.',
      metrics: ['11+ competitors tracked', '24h refresh rate', '4 competitive dimensions'],
    },
    {
      icon: Users,
      title: 'Customer Intelligence',
      description:
        'Reviews, demand signals, and tenant insights. Understand what customers say about you vs competitors. Spot churn signals before they hit occupancy.',
      metrics: ['Review sentiment analysis', 'Demand forecasting', 'Tenant journey mapping'],
    },
    {
      icon: TrendingUp,
      title: 'Pricing Intelligence',
      description:
        'Dynamic pricing recommendations backed by real-time competitor monitoring. Increase revenue $16K–$45K annually. Know exactly what each unit should rent for.',
      metrics: ['Real-time rate monitoring', 'Unit-level recommendations', 'Promo strategy optimization'],
    },
  ];

  return (
    <main className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary leading-tight">
              Storage Intelligence <span className="text-orange-accent">for Every Operator</span>
            </h1>
            <p className="text-xl text-secondary max-w-3xl mx-auto leading-relaxed">
              Stop guessing. Start earning. StorScale combines market, customer, and pricing intelligence
              into one system that thinks, recommends, and acts. Average client adds $16K–$45K in annual revenue.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link
                href="/report"
                className="inline-block bg-orange-accent hover:bg-orange-hover text-dark font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                Get Your Revenue Intelligence Report
              </Link>
              <Link
                href="/calculator"
                className="inline-block bg-dark-elevated hover:bg-dark-button border border-subtle text-primary font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                Calculate Your ROI
              </Link>
            </div>

            <p className="text-sm text-secondary pt-4">
              Free report. No credit card required. Results in 60 seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-elevated/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-4xl sm:text-5xl font-bold text-orange-accent">{stat.metric}</div>
                <p className="text-primary font-semibold">{stat.description}</p>
                <p className="text-secondary text-sm">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intelligence Pillars Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-primary">
              Three Pillars of Storage Intelligence
            </h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto">
              Market, customer, and pricing intelligence working together to drive revenue growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {intelligencePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={index}
                  className="rounded-lg border border-subtle bg-dark-elevated p-8 hover:border-orange-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-accent/10"
                >
                  <div className="w-12 h-12 rounded-lg bg-orange-accent/10 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-orange-accent" />
                  </div>

                  <h3 className="text-2xl font-bold text-primary mb-4">{pillar.title}</h3>
                  <p className="text-secondary mb-6 leading-relaxed">{pillar.description}</p>

                  <div className="space-y-2 pt-6 border-t border-subtle">
                    {pillar.metrics.map((metric, midx) => (
                      <div key={midx} className="flex items-center gap-2 text-sm text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-accent" />
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-elevated/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary">
            Your Revenue is Leaving the Table Right Now
          </h2>
          <p className="text-lg text-secondary">
            Get a free Revenue Intelligence Report. See exactly what you're missing in dollars, not scores.
            See competitive benchmarks, pricing gaps, and actionable recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report"
              className="inline-block bg-orange-accent hover:bg-orange-hover text-dark font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              Get Your Free Report
            </Link>
            <Link
              href="/pricing"
              className="inline-block bg-dark-elevated hover:bg-dark-button border border-subtle text-primary font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

interface PricingCardProps {
  tier: 'monitor' | 'optimize' | 'command';
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: {
    text: string;
    href: string;
  };
  highlighted?: boolean;
  badge?: string;
}

export default function PricingCard({
  tier,
  name,
  price,
  description,
  features,
  cta,
  highlighted = false,
  badge,
}: PricingCardProps) {
  const borderColor = highlighted ? 'border-orange-accent' : 'border-subtle';
  const bgColor = highlighted ? 'bg-dark-elevated' : 'bg-dark';
  const buttonVariant = highlighted
    ? 'bg-orange-accent hover:bg-orange-hover text-dark'
    : 'bg-dark-elevated hover:bg-dark-button border border-subtle text-primary';

  return (
    <div
      className={`relative rounded-lg border-2 ${borderColor} ${bgColor} p-8 transition-all duration-300 hover:shadow-lg hover:shadow-orange-accent/10 flex flex-col h-full`}
    >
      {badge && (
        <div className="absolute -top-4 left-8 inline-block bg-orange-accent text-dark px-3 py-1 rounded-full text-sm font-semibold">
          {badge}
        </div>
      )}

      <div>
        <h3 className="text-2xl font-bold text-primary mb-2">{name}</h3>
        <p className="text-secondary text-sm mb-6">{description}</p>

        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-primary">{price}</span>
            {price !== 'Custom' && <span className="text-secondary text-sm">/month/facility</span>}
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-orange-accent flex-shrink-0 mt-0.5" />
              <span className="text-secondary text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <Link
        href={cta.href}
        className={`w-full py-3 px-4 rounded-lg font-semibold text-center transition-colors duration-200 ${buttonVariant} mt-auto`}
      >
        {cta.text}
      </Link>
    </div>
  );
}

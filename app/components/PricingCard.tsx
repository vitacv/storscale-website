'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

interface PricingCardProps {
  tier: 'monitor' | 'optimize' | 'command';
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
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
  ctaHref,
  highlighted = false,
  badge,
}: PricingCardProps) {
  const borderColor = highlighted ? 'border-storscale-accent' : 'border-storscale-border';
  const bgColor = highlighted ? 'bg-storscale-dark/80' : 'bg-storscale-dark';
  const buttonColor = highlighted ? 'btn-primary' : 'btn-outline';

  return (
    <div
      className={`card ${bgColor} ${borderColor} border-2 rounded-lg p-8 flex flex-col h-full transition-all duration-200 hover:shadow-lg hover:shadow-storscale-accent/10`}
    >
      {/* Badge */}
      {badge && (
        <div className="mb-4">
          <span className="badge text-xs font-semibold">{badge}</span>
        </div>
      )}

      {/* Tier Name */}
      <h3 className="text-2xl font-bold text-storscale-text mb-2">{name}</h3>

      {/* Description */}
      <p className="text-storscale-muted text-sm mb-6">{description}</p>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-storscale-text">{price}</span>
          {price !== 'Custom' && <span className="text-storscale-muted text-sm">/month/facility</span>}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check size={20} className="text-storscale-accent flex-shrink-0 mt-0.5" />
            <span className="text-storscale-text text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Link href={ctaHref} className={`${buttonColor} text-center w-full`}>
        {cta}
      </Link>

      {/* Tier Label (hidden but available for accessibility) */}
      <span className="sr-only">{tier} tier</span>
    </div>
  );
}

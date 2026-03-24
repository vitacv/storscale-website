'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: '/market-intelligence', label: 'Market Intelligence' },
    { href: '/customer-intelligence', label: 'Customer Intelligence' },
    { href: '/pricing-intelligence', label: 'Pricing Intelligence' },
    { href: '/pricing', label: 'Pricing' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-storscale-bg border-b border-storscale-border">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl text-storscale-text">
          StorScale
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-storscale-text hover:text-storscale-accent transition-colors text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/report"
          className="hidden md:block btn-primary text-sm"
        >
          Revenue Intelligence Report
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:bg-storscale-dark rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X size={24} className="text-storscale-text" />
          ) : (
            <Menu size={24} className="text-storscale-text" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-storscale-border bg-storscale-dark">
          <div className="container py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-storscale-text hover:text-storscale-accent transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/report"
              className="block btn-primary text-center text-sm"
              onClick={() => setIsOpen(false)}
            >
              Revenue Intelligence Report
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

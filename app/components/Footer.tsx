'use client';

import Link from 'next/link';
import { Mail, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { href: '/market-intelligence', label: 'Market Intelligence' },
      { href: '/customer-intelligence', label: 'Customer Intelligence' },
      { href: '/pricing-intelligence', label: 'Pricing Intelligence' },
      { href: '/pricing', label: 'Pricing' },
    ],
    company: [
      { href: '/', label: 'About' },
      { href: '/', label: 'Blog' },
      { href: '/', label: 'Case Studies' },
      { href: '/', label: 'Contact' },
    ],
    legal: [
      { href: '/', label: 'Privacy Policy' },
      { href: '/', label: 'Terms of Service' },
      { href: '/', label: 'Security' },
      { href: '/', label: 'Compliance' },
    ],
  };

  return (
    <footer className="bg-storscale-dark border-t border-storscale-border mt-20">
      <div className="container py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-bold text-lg text-storscale-text mb-4">StorScale</h3>
            <p className="text-storscale-muted text-sm leading-relaxed mb-6">
              Storage Intelligence Platform for acquisition, operations, and growth.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-storscale-muted hover:text-storscale-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-storscale-muted hover:text-storscale-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-storscale-muted hover:text-storscale-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-storscale-text mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-storscale-text mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-storscale-text mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-storscale-border" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-storscale-muted text-sm">
            © {currentYear} StorScale. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/"
              className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
            >
              Privacy
            </Link>
            <Link
              href="/"
              className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
            >
              Terms
            </Link>
            <Link
              href="/"
              className="text-storscale-muted hover:text-storscale-accent transition-colors text-sm"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

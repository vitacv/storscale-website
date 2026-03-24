import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { href: '/', label: 'Home' },
    { href: '/#intelligence', label: 'Intelligence' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/market-intelligence', label: 'Market' },
    { href: '/pricing-intelligence', label: 'Pricing Intel' },
    { href: '/customer-intelligence', label: 'Customer' },
  ];

  const productLinks = [
    { href: '/pricing', label: 'Plans' },
    { href: '/report', label: 'Revenue Report' },
    { href: '/calculator', label: 'ROI Calculator' },
    { href: '#', label: 'API Docs' },
    { href: '#', label: 'Integrations' },
  ];

  const resourceLinks = [
    { href: '#', label: 'Blog' },
    { href: '#', label: 'Case Studies' },
    { href: '#', label: 'Guides' },
    { href: '#', label: 'FAQ' },
  ];

  const legalLinks = [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'Cookie Policy' },
  ];

  return (
    <footer className="bg-dark-elevated border-t border-subtle">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-accent to-orange-hover flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-primary">StorScale</span>
            </Link>
            <p className="text-secondary text-sm mb-6">
              Storage Intelligence Platform combining market, customer, and pricing intelligence.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-secondary hover:text-orange-accent transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-secondary hover:text-orange-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-secondary hover:text-orange-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-primary font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-primary font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-primary font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Column */}
          <div className="bg-dark rounded-lg p-6 border border-subtle">
            <h3 className="text-primary font-semibold mb-2">Ready to grow?</h3>
            <p className="text-secondary text-sm mb-4">
              Get your Revenue Intelligence Report in 60 seconds.
            </p>
            <Link
              href="/report"
              className="inline-block w-full text-center px-4 py-2 bg-orange-accent text-white text-sm font-medium rounded-lg hover:bg-orange-hover transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-subtle pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-secondary text-sm">
              © {currentYear} StorScale. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-secondary text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

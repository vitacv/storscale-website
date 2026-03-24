'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/#intelligence', label: 'Intelligence' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/market-intelligence', label: 'Market' },
    { href: '/pricing-intelligence', label: 'Pricing Intel' },
    { href: '/customer-intelligence', label: 'Customer' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-accent to-orange-hover rounded-lg flex items-center justify-center group-hover:shadow-lg transition-shadow">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-lg font-bold text-primary group-hover:text-orange-accent transition-colors">
              StorScale
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-secondary hover:text-primary transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/report"
              className="px-6 py-2 rounded-lg bg-orange-accent hover:bg-orange-hover text-white font-medium transition-colors"
            >
              Get Report
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-subtle transition-colors text-primary"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-subtle">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 text-secondary hover:text-primary hover:bg-subtle rounded-lg transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/report"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-lg bg-orange-accent hover:bg-orange-hover text-white font-medium transition-colors mt-2"
              >
                Get Report
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

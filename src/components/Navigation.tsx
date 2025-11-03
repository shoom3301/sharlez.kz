'use client';

import { useState } from 'react';
import { i18n } from '@/app/i18n';
import { LogoSvg } from '@/components/Logo';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl sm:text-2xl font-bold text-primary-700">
              <div>
                  {LogoSvg}
                  <span>{i18n.siteName}</span>
              </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-700 hover:text-primary-600 transition">{i18n.nav.about}</a>
            <a href="#services" className="text-gray-700 hover:text-primary-600 transition">{i18n.nav.services}</a>
            <a href="#blog" className="text-gray-700 hover:text-primary-600 transition">{i18n.nav.cases}</a>
            <a href="#reviews" className="text-gray-700 hover:text-primary-600 transition">{i18n.nav.reviews}</a>
            <a href="#contacts" className="text-gray-700 hover:text-primary-600 transition">{i18n.nav.contacts}</a>
          </div>

          {/* Desktop CTA Button */}
          <a
            href="#consultation"
            className="hidden md:inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
          >
            {i18n.nav.consultation}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-1">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
            >
              {i18n.nav.about}
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
            >
              {i18n.nav.services}
            </a>
            <a
              href="#blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
            >
              {i18n.nav.cases}
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
            >
              {i18n.nav.reviews}
            </a>
            <a
              href="#contacts"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition"
            >
              {i18n.nav.contacts}
            </a>
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition text-center font-semibold mt-2"
            >
              {i18n.nav.consultation}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

'use client';

import { useState } from 'react';
import { i18n } from '@/app/i18n';
import { LogoSvg } from '@/components/Logo';
import './styles.css';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navigation">
      <div className="navigation__container">
        <div className="navigation__header">
          <div className="navigation__brand">
              <div>
                  {LogoSvg}
                  <span>{i18n.siteName}</span>
              </div>
          </div>

          {/* Desktop Navigation */}
          <div className="navigation__links">
            <a href="#about" className="navigation__link">{i18n.nav.about}</a>
            <a href="#services" className="navigation__link">{i18n.nav.services}</a>
            <a href="#blog" className="navigation__link">{i18n.nav.cases}</a>
            <a href="#reviews" className="navigation__link">{i18n.nav.reviews}</a>
            <a href="#contacts" className="navigation__link">{i18n.nav.contacts}</a>
          </div>

          {/* Desktop CTA Button */}
          <a
            href="#consultation"
            className="navigation__cta"
          >
            {i18n.nav.consultation}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="navigation__mobile-button"
          >
            <svg className="navigation__mobile-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="navigation__mobile-menu">
          <div className="navigation__mobile-menu-container">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-link"
            >
              {i18n.nav.about}
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-link"
            >
              {i18n.nav.services}
            </a>
            <a
              href="#blog"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-link"
            >
              {i18n.nav.cases}
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-link"
            >
              {i18n.nav.reviews}
            </a>
            <a
              href="#contacts"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-link"
            >
              {i18n.nav.contacts}
            </a>
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="navigation__mobile-cta"
            >
              {i18n.nav.consultation}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Find Doctors', href: '/doctors' },
    { label: 'Hospitals', href: '/hospitals' },
    { label: 'Surgeries', href: '/surgeries' },
    { label: 'Medicines', href: '/medicines' },
    { label: 'Shop', href: '/shop' },
    { label: 'Labs', href: '/diagnostic', highlight: true },
    { label: 'Health Hub', href: '/health-hub' },
    { label: 'Forum', href: '/forum' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexShrink: 0,
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#0d2d4e',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  color: '#ffffff',
                  fontWeight: 'bold',
                  fontSize: '14px',
                }}
              >
                M
              </span>
            </div>
            <span
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#0d2d4e',
                display: 'none',
              }}
              className="desktop-logo"
            >
              MARHAM
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '0.25rem',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '0.5rem 0.75rem',
                  fontSize: '14px',
                  fontWeight: 500,
                  borderRadius: '6px',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                  backgroundColor: link.highlight ? '#004D71' : 'transparent',
                  color: link.highlight ? '#ffffff' : '#374151',
                }}
                onMouseEnter={(e) => {
                  if (!link.highlight) {
                    e.currentTarget.style.color = '#004D71';
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!link.highlight) {
                    e.currentTarget.style.color = '#374151';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            {/* Phone icon button */}
            <button
              style={{
                padding: '0.5rem',
                backgroundColor: '#0d2d4e',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
              }}
              className="phone-button"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#004D71';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#0d2d4e';
              }}
            >
              <svg
                style={{ width: '20px', height: '20px' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </button>

            {/* Login/Register Desktop */}
            <Link
              href="/login"
              style={{
                padding: '0.5rem 0.75rem',
                fontSize: '14px',
                fontWeight: 500,
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                display: 'none',
              }}
              className="login-link"
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#004D71';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#374151';
              }}
            >
              Login
            </Link>
            <Link
              href="/register"
              style={{
                padding: '0.5rem 0.75rem',
                fontSize: '14px',
                fontWeight: 500,
                backgroundColor: '#004D71',
                color: '#ffffff',
                borderRadius: '6px',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease',
                display: 'none',
              }}
              className="register-button"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#003557';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#004D71';
              }}
            >
              Register
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                padding: '0.5rem',
                color: '#374151',
                border: 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                display: 'block',
              }}
              className="mobile-menu-button"
            >
              <svg
                style={{ width: '24px', height: '24px' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav
            style={{
              display: 'block',
              paddingBottom: '1rem',
            }}
            className="mobile-nav"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: 'block',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 500,
                  backgroundColor: link.highlight ? '#004D71' : 'transparent',
                  color: link.highlight ? '#ffffff' : '#374151',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  marginBottom: '0.25rem',
                }}
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  if (!link.highlight) {
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!link.highlight) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
            <div
              style={{
                padding: '0.5rem 0.75rem',
                borderTop: '1px solid #e5e7eb',
                marginTop: '0.5rem',
              }}
            >
              <Link
                href="/login"
                style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#374151',
                  textDecoration: 'none',
                  padding: '0.5rem 0',
                  transition: 'color 0.2s ease',
                }}
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#004D71';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#374151';
                }}
              >
                Login
              </Link>
              <Link
                href="/register"
                style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: 500,
                  backgroundColor: '#004D71',
                  color: '#ffffff',
                  borderRadius: '6px',
                  padding: '0.5rem 0.75rem',
                  marginTop: '0.5rem',
                  textAlign: 'center',
                  textDecoration: 'none',
                  transition: 'background-color 0.2s ease',
                }}
                onClick={() => setMobileMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#003557';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#004D71';
                }}
              >
                Register
              </Link>
            </div>
          </nav>
        )}
      </div>

      <style>{`
        @media (min-width: 640px) {
          .phone-button {
            display: flex !important;
          }
          .login-link {
            display: inline-block !important;
          }
          .register-button {
            display: inline-block !important;
          }
          .desktop-logo {
            display: inline !important;
          }
        }
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}

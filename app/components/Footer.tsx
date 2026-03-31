'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Terms & Policies', href: '/terms' },
    { label: 'About Us', href: '/about' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'All Cities', href: '/cities' },
    { label: 'All Doctors', href: '/all-doctors' },
  ];

  const contactInfo = [
    { icon: '📞', text: '0311-1222398', href: 'tel:03111222398' },
    { icon: '✉️', text: 'info@marham.pk', href: 'mailto:info@marham.pk' },
  ];

  return (
    <footer
      style={{
        backgroundColor: '#0d2d4e',
        color: '#ffffff',
        marginTop: '0',
      }}
    >
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '2.5rem 1.25rem 1.5rem' }}>
        {/* Top Row: Logo + Contact */}
        <div
          className="footer-top"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                backgroundColor: '#004D71',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: '#ffffff', fontWeight: 'bold', fontSize: '16px' }}>M</span>
            </div>
            <div>
              <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>MARHAM</span>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', margin: '0.1rem 0 0' }}>Pakistan's Healthcare Platform</p>
            </div>
          </div>

          {/* Contact */}
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            {contactInfo.map((item) => (
              <a
                key={item.text}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              >
                <span>{item.icon}</span>
                {item.text}
              </a>
            ))}
          </div>
        </div>

        {/* Links Row */}
        <div
          className="footer-links"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: '1.25rem 0',
          }}
        >
          {footerLinks.map((link, idx) => (
            <span key={link.href} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link
                href={link.href}
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.7)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  padding: '0.25rem 0.125rem',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                {link.label}
              </Link>
              {idx < footerLinks.length - 1 && (
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px' }}>|</span>
              )}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div
          style={{
            textAlign: 'center',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
            &copy; {currentYear} Marham. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

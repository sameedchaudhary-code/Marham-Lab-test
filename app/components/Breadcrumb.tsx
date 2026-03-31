'use client';

import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="breadcrumb"
      style={{
        backgroundColor: '#f8fafc',
        borderBottom: '1px solid #e2e8f0',
        padding: '12px 0',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 1rem',
        }}
      >
        <ol
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {items.map((item, index) => (
            <li
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {item.href ? (
                <>
                  <Link
                    href={item.href}
                    style={{
                      color: '#004D71',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#003557';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#004D71';
                    }}
                  >
                    {item.label}
                  </Link>
                  {index < items.length - 1 && (
                    <span
                      style={{
                        color: '#cbd5e1',
                        margin: '0 0.25rem',
                      }}
                    >
                      ›
                    </span>
                  )}
                </>
              ) : (
                <span
                  style={{
                    color: '#9ca3af',
                  }}
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';

export interface PackageCardProps {
  id: string;
  name: string;
  description: string;
  testCount: number;
  includedTests: string[];
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  isPopular?: boolean;
  slug?: string;
}

export default function PackageCard({
  id,
  name,
  description,
  testCount,
  includedTests,
  originalPrice,
  discountedPrice,
  discountPercentage,
  isPopular = false,
  slug = '',
}: PackageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const detailLink = slug ? `/diagnostic/package/${slug}` : `/diagnostic/package/${id}`;

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '16px',
        border: isPopular ? '2px solid #059669' : isHovered ? '1px solid #004D71' : '1px solid #e2e8f0',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'all 0.2s ease',
        backgroundColor: isPopular ? '#f0fdf4' : '#ffffff',
        boxShadow: isPopular ? '0 10px 25px rgba(5,150,105,0.15)' : isHovered ? '0 4px 12px rgba(0,77,113,0.1)' : '0 1px 3px rgba(0,0,0,0.05)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '1rem',
            backgroundColor: '#059669',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: 700,
            padding: '0.4rem 0.8rem',
            borderRadius: '9999px',
          }}
        >
          Most Popular
        </div>
      )}

      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            backgroundColor: '#f59e0b',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: 700,
            padding: '0.4rem 0.6rem',
            borderRadius: '6px',
          }}
        >
          {discountPercentage}% OFF
        </div>
      )}

      {/* Package Name */}
      <h3
        style={{
          fontSize: '18px',
          fontWeight: 700,
          color: '#0d2d4e',
          marginBottom: '0.5rem',
          marginTop: isPopular ? '0.75rem' : 0,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: '14px',
          color: '#6b7280',
          marginBottom: '1rem',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {description}
      </p>

      {/* Test Count */}
      <div
        style={{
          marginBottom: '1rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <svg
          style={{
            width: '18px',
            height: '18px',
            color: '#004D71',
            flexShrink: 0,
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#004D71',
            margin: 0,
          }}
        >
          Includes {testCount} Tests
        </p>
      </div>

      {/* Included Tests List */}
      <div
        style={{
          marginBottom: '1.5rem',
          flex: 1,
        }}
      >
        <p
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: '#374151',
            marginBottom: '0.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          Tests Included:
        </p>
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}
        >
          {includedTests.slice(0, 5).map((test, index) => (
            <li
              key={index}
              style={{
                fontSize: '13px',
                color: '#6b7280',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                marginBottom: '0.4rem',
              }}
            >
              <span style={{ color: '#059669', fontWeight: 700, marginTop: '1px' }}>✓</span>
              <span>{test}</span>
            </li>
          ))}
          {includedTests.length > 5 && (
            <li
              style={{
                fontSize: '13px',
                color: '#6b7280',
                fontStyle: 'italic',
                marginTop: '0.5rem',
              }}
            >
              + {includedTests.length - 5} more tests
            </li>
          )}
        </ul>
      </div>

      {/* Pricing */}
      <div
        style={{
          marginBottom: '1.5rem',
          paddingBottom: '1.5rem',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.75rem',
          }}
        >
          <span
            style={{
              fontSize: '24px',
              fontWeight: 900,
              color: '#0d2d4e',
            }}
          >
            Rs. {discountedPrice.toLocaleString()}
          </span>
          {originalPrice > discountedPrice && (
            <span
              style={{
                fontSize: '14px',
                color: '#9ca3af',
                textDecoration: 'line-through',
              }}
            >
              Rs. {originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* View Package Button */}
      <Link
        href={detailLink}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          borderRadius: '10px',
          fontWeight: 700,
          transition: 'all 0.2s ease',
          textAlign: 'center',
          textDecoration: 'none',
          fontSize: '14px',
          border: 'none',
          cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif",
          backgroundColor: isPopular ? '#059669' : '#0d2d4e',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = isPopular ? '#047857' : '#004D71';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = isPopular ? '#059669' : '#0d2d4e';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        View Package
        <svg
          style={{ width: '16px', height: '16px' }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      </Link>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';

export interface TestCardProps {
  id: string;
  name: string;
  category: string;
  sampleType: string;
  minPrice: number;
  maxPrice: number;
  reportTime: string;
  homeCollection?: boolean;
  slug?: string;
}

export default function TestCard({
  id,
  name,
  category,
  sampleType,
  minPrice,
  maxPrice,
  reportTime,
  homeCollection = false,
  slug = '',
}: TestCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const detailLink = slug ? `/diagnostic/${slug}` : `/diagnostic/${id}`;

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: isHovered ? '1px solid #004D71' : '1px solid #e2e8f0',
        padding: '1.25rem',
        transition: 'all 0.2s ease',
        boxShadow: isHovered ? '0 4px 12px rgba(0,77,113,0.1)' : '0 1px 3px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left accent bar on hover */}
      {isHovered && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '4px',
            backgroundColor: '#004D71',
          }}
        />
      )}

      {/* Category & Home Collection Badges */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '0.75rem',
          gap: '0.5rem',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            backgroundColor: '#e6f2f7',
            color: '#0d2d4e',
            fontSize: '11px',
            fontWeight: 700,
            padding: '0.4rem 0.6rem',
            borderRadius: '9999px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {category}
        </span>
        {homeCollection && (
          <span
            style={{
              display: 'inline-block',
              backgroundColor: '#ecfdf5',
              color: '#059669',
              fontSize: '11px',
              fontWeight: 700,
              padding: '0.4rem 0.6rem',
              borderRadius: '9999px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            Home Delivery
          </span>
        )}
      </div>

      {/* Test Name */}
      <Link
        href={detailLink}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          display: 'block',
          marginBottom: '0.75rem',
        }}
      >
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 800,
            color: '#0d2d4e',
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            fontFamily: "'DM Sans', sans-serif",
            cursor: 'pointer',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#004D71'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#0d2d4e'; }}
        >
          {name}
        </h3>
      </Link>

      {/* Sample Type */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.75rem',
          fontSize: '13px',
          color: '#6b7280',
        }}
      >
        <svg
          style={{ width: '16px', height: '16px', flexShrink: 0 }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.5 3v2.25m0 13.5v2.25M3 9.5h2.25m13.5 0H21M3 12a9 9 0 1118 0 9 9 0 01-18 0z"
          />
        </svg>
        <span>{sampleType}</span>
      </div>

      {/* Divider */}
      <div
        style={{
          height: '1px',
          backgroundColor: '#e5e7eb',
          margin: '0.75rem 0',
        }}
      />

      {/* Price Section */}
      <div style={{ marginBottom: '0.75rem' }}>
        <p
          style={{
            fontSize: '11px',
            color: '#9ca3af',
            marginBottom: '0.25rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          Starting from
        </p>
        <p
          style={{
            fontSize: '22px',
            fontWeight: 900,
            color: '#0d2d4e',
            margin: 0,
          }}
        >
          Rs. {minPrice.toLocaleString()}
        </p>
      </div>

      {/* Report Time */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
          fontSize: '12px',
          color: '#6b7280',
          marginTop: 'auto',
        }}
      >
        <svg
          style={{ width: '16px', height: '16px', flexShrink: 0 }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 1.5m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Reports in {reportTime}</span>
      </div>

      {/* Book Now Button */}
      <Link
        href={detailLink}
        style={{
          width: '100%',
          backgroundColor: '#0d2d4e',
          color: '#ffffff',
          padding: '0.75rem 1rem',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: 700,
          border: 'none',
          cursor: 'pointer',
          textAlign: 'center',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          transition: 'all 0.2s ease',
          fontFamily: "'DM Sans', sans-serif",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#004D71';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#0d2d4e';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        Book Now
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

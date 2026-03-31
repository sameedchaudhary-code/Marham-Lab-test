'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

const popularSearches = [
  { label: 'CBC Test', slug: 'complete-blood-count' },
  { label: 'Thyroid Function Test', slug: 'thyroid-function-test' },
  { label: 'Vitamin D Test', slug: 'vitamin-d-test' },
  { label: 'HbA1c (Diabetes)', slug: 'hba1c-glycated-hemoglobin' },
  { label: 'Lipid Profile', slug: 'lipid-profile' },
  { label: 'Liver Function Test', slug: 'liver-function-test' },
  { label: 'Hepatitis B Test', slug: 'hepatitis-b-hbsag' },
  { label: 'Urine Test', slug: 'urine-routine-examination' },
];

const allSuggestions = [
  { label: 'Complete Blood Count (CBC)', slug: 'complete-blood-count', category: 'Hematology' },
  { label: 'Random Blood Sugar Test', slug: 'random-blood-sugar', category: 'Diabetes' },
  { label: 'Fasting Blood Sugar Test', slug: 'fasting-blood-sugar', category: 'Diabetes' },
  { label: 'HbA1c (Glycated Hemoglobin)', slug: 'hba1c-glycated-hemoglobin', category: 'Diabetes' },
  { label: 'Thyroid Function Test (T3, T4, TSH)', slug: 'thyroid-function-test', category: 'Thyroid' },
  { label: 'TSH Test', slug: 'tsh-thyroid-stimulating-hormone', category: 'Thyroid' },
  { label: 'Lipid Profile', slug: 'lipid-profile', category: 'Biochemistry' },
  { label: 'Liver Function Test (LFT)', slug: 'liver-function-test', category: 'Liver' },
  { label: 'Kidney Function Test (KFT)', slug: 'kidney-function-test', category: 'Kidney' },
  { label: 'Urine Test (Routine Examination)', slug: 'urine-routine-examination', category: 'Biochemistry' },
  { label: 'Vitamin D Test', slug: 'vitamin-d-test', category: 'Vitamins' },
  { label: 'Vitamin B12 Test', slug: 'vitamin-b12-test', category: 'Vitamins' },
  { label: 'Iron Profile Test', slug: 'iron-profile', category: 'Hematology' },
  { label: 'Hepatitis B Test (HBsAg)', slug: 'hepatitis-b-hbsag', category: 'Infectious Disease' },
  { label: 'Hepatitis C Test (Anti-HCV)', slug: 'hepatitis-c-anti-hcv', category: 'Infectious Disease' },
  { label: 'Uric Acid Test', slug: 'uric-acid-test', category: 'Biochemistry' },
  { label: 'ESR Test', slug: 'esr-erythrocyte-sedimentation-rate', category: 'Hematology' },
  { label: 'Blood Group Test', slug: 'blood-group-test', category: 'Hematology' },
  { label: 'Dengue Test (NS1 Antigen)', slug: 'dengue-ns1-antigen', category: 'Infectious Disease' },
  { label: 'Serum Creatinine Test', slug: 'serum-creatinine', category: 'Kidney' },
  { label: 'Calcium Blood Test', slug: 'calcium-test', category: 'Biochemistry' },
  { label: 'Troponin I Test (Cardiac)', slug: 'troponin-i-cardiac', category: 'Cardiac' },
  { label: 'CRP Test (C-Reactive Protein)', slug: 'crp-c-reactive-protein', category: 'Biochemistry' },
  { label: 'Prolactin Test', slug: 'prolactin-test', category: 'Hormones' },
];

export default function SearchBar({
  onSearch,
  placeholder = 'Search lab tests...',
}: SearchBarProps) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (onSearch) onSearch(newValue);
  };

  // Filter suggestions based on input
  const filtered = value.trim().length > 0
    ? allSuggestions.filter(s =>
        s.label.toLowerCase().includes(value.toLowerCase()) ||
        s.category.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 6)
    : [];

  const showDropdown = isFocused && (value.trim().length === 0 || filtered.length > 0);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {/* Search Icon */}
        <div
          style={{
            position: 'absolute',
            left: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <svg
            style={{ width: '20px', height: '20px', color: '#9ca3af' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '14px 16px 14px 48px',
            fontSize: '15px',
            border: '1px solid #e2e8f0',
            borderRadius: showDropdown ? '12px 12px 0 0' : '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.2s ease',
            boxSizing: 'border-box',
            outline: 'none',
            color: '#374151',
            backgroundColor: '#ffffff',
          }}
        />

        {/* Clear button */}
        {value && (
          <button
            onClick={() => {
              setValue('');
              if (onSearch) onSearch('');
            }}
            style={{
              position: 'absolute',
              right: '12px',
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              fontSize: '18px',
              padding: '4px',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderTop: 'none',
            borderRadius: '0 0 12px 12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            zIndex: 50,
            maxHeight: '320px',
            overflowY: 'auto',
          }}
        >
          {value.trim().length === 0 ? (
            /* Popular searches when empty */
            <div style={{ padding: '12px 16px' }}>
              <p style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 8px 0' }}>
                Popular Searches
              </p>
              {popularSearches.map((item) => (
                <Link
                  key={item.slug}
                  href={`/diagnostic/${item.slug}`}
                  onClick={() => setIsFocused(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 4px',
                    textDecoration: 'none',
                    color: '#374151',
                    fontSize: '14px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f3f4f6'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <span style={{ color: '#9ca3af', fontSize: '13px' }}>🔍</span>
                  {item.label}
                </Link>
              ))}
            </div>
          ) : (
            /* Filtered results */
            <div style={{ padding: '8px' }}>
              {filtered.map((item) => (
                <Link
                  key={item.slug}
                  href={`/diagnostic/${item.slug}`}
                  onClick={() => setIsFocused(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    textDecoration: 'none',
                    color: '#374151',
                    fontSize: '14px',
                    fontWeight: '500',
                    borderRadius: '8px',
                    transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0f8ff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <span>{item.label}</span>
                  <span style={{ fontSize: '11px', color: '#9ca3af', backgroundColor: '#f3f4f6', padding: '2px 8px', borderRadius: '9999px' }}>
                    {item.category}
                  </span>
                </Link>
              ))}
              {filtered.length === 0 && (
                <p style={{ padding: '12px', textAlign: 'center', color: '#9ca3af', fontSize: '14px', margin: 0 }}>
                  No tests found for "{value}"
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

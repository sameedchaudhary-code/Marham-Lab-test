'use client';

import { useState, useMemo } from 'react';
import TestCard from '@/app/components/TestCard';
import PackageCard from '@/app/components/PackageCard';
import SearchBar from '@/app/components/SearchBar';
import { labTests, categories } from '@/app/data/tests';
import { healthPackages } from '@/app/data/packages';

// Helper function to get price range from lab prices
function getTestPriceRange(test: typeof labTests[0]) {
  if (!test.labPrices || test.labPrices.length === 0) {
    return { minPrice: 0, maxPrice: 0 };
  }
  const prices = test.labPrices.map((p) => p.price);
  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
}

// Category emoji mappings
const categoryEmojis: { [key: string]: string } = {
  Hematology: '🩸',
  Biochemistry: '🔬',
  Thyroid: '⚕️',
  Diabetes: '🔬',
  Liver: '🧬',
  Kidney: '💧',
  Cardiac: '❤️',
  'Infectious Disease': '🦠',
  Vitamins: '💊',
  Hormones: '⚕️',
  Allergy: '🛡️',
  Other: '📋',
};

const TOP_TESTS_COUNT = 8;

export default function DiagnosticPage() {
  const [activeTab, setActiveTab] = useState<'tests' | 'packages'>('tests');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAllTests, setShowAllTests] = useState(false);

  // Filter lab tests based on search and category
  const filteredTests = useMemo(() => {
    return labTests.filter((test) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        test.name.toLowerCase().includes(q) ||
        test.shortName.toLowerCase().includes(q) ||
        (test.alsoKnownAs && test.alsoKnownAs.some(aka => aka.toLowerCase().includes(q))) ||
        test.category.toLowerCase().includes(q);
      const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Show all when searching or filtering, otherwise limit
  const isFiltering = searchQuery.length > 0 || selectedCategory !== 'All';
  const displayedTests = isFiltering || showAllTests ? filteredTests : filteredTests.slice(0, TOP_TESTS_COUNT);
  const hasMoreTests = !isFiltering && !showAllTests && filteredTests.length > TOP_TESTS_COUNT;

  // Filter health packages based on search
  const filteredPackages = useMemo(() => {
    return healthPackages.filter((pkg) => {
      return (
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [searchQuery]);

  // Prepare package card props with test names
  const packageCardProps = useMemo(() => {
    return filteredPackages.map((pkg) => {
      const includedTestNames = pkg.testsIncluded
        .map((testId) => {
          const test = labTests.find((t) => t.id === testId);
          return test ? test.name : testId;
        })
        .filter((name) => name);

      return {
        id: pkg.id,
        name: pkg.name,
        description: pkg.description,
        testCount: pkg.testsIncluded.length,
        includedTests: includedTestNames,
        originalPrice: pkg.originalPrice,
        discountedPrice: pkg.discountedPrice,
        discountPercentage: pkg.discount,
        isPopular: pkg.popular || false,
        slug: pkg.slug,
      };
    });
  }, [filteredPackages]);

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        backgroundColor: '#f9fafb',
        minHeight: '100vh',
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #004D71 0%, #0d2d4e 100%)',
          position: 'relative',
          overflow: 'hidden',
          padding: '3rem 1.5rem',
        }}
      >
        {/* Subtle radial gradient circle background */}
        <div
          style={{
            position: 'absolute',
            top: '-200px',
            right: '-200px',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
          }}
        >
          {/* Label Badge */}
          <div
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 700,
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              marginBottom: '1.5rem',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            Diagnostic Center
          </div>

          {/* Main Heading */}
          <h1
            className="hero-heading"
            style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              color: '#ffffff',
              margin: '0 0 1rem 0',
              lineHeight: 1.2,
            }}
          >
            Lab Tests &amp; Health Packages
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '1.1rem',
              color: 'rgba(255, 255, 255, 0.85)',
              margin: '0 0 2rem 0',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Compare prices from top labs. Book online with home sample collection.
          </p>

          {/* Search Bar */}
          <div
            style={{
              margin: '0 auto 2rem',
              maxWidth: '500px',
            }}
          >
            <SearchBar
              onSearch={setSearchQuery}
              placeholder={
                activeTab === 'tests'
                  ? 'Search lab tests, symptoms, or sample type...'
                  : 'Search health packages...'
              }
            />
          </div>

          {/* Trust Chips Row */}
          <div
            className="hero-chips-row"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {[
              { icon: '✓', text: 'Verified Labs' },
              { icon: '✓', text: 'Home Collection' },
              { icon: '✓', text: 'Secure Reports' },
              { icon: '✓', text: '24/7 Support' },
            ].map((chip, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '14px',
                  color: '#ffffff',
                  fontWeight: 600,
                }}
              >
                <span style={{ fontSize: '18px' }}>{chip.icon}</span>
                {chip.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div
        style={{
          backgroundColor: '#0d2d4e',
          padding: '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
          }}
          className="stats-grid"
        >
          {[
            { label: '24+ Lab Tests', value: labTests.length },
            { label: '8 Health Packages', value: healthPackages.length },
            { label: '6 Partner Labs', value: 6 },
            { label: 'Home Collection', value: '100%' },
          ].map((stat, idx) => (
            <div key={idx} style={{ textAlign: 'center' }}>
              <p
                style={{
                  fontSize: '20px',
                  fontWeight: 900,
                  color: '#059669',
                  margin: '0 0 0.5rem 0',
                }}
              >
                {typeof stat.value === 'number' ? stat.value : stat.value}
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.75)',
                  margin: 0,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem 1.5rem',
        }}
      >
        {/* Tab Toggle */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            alignItems: 'center',
          }}
        >
          <div
            className="tab-container"
            style={{
              display: 'flex',
              gap: '0.75rem',
              backgroundColor: '#f3f4f6',
              padding: '0.5rem',
              borderRadius: '12px',
              width: '100%',
            }}
          >
            {(['tests', 'packages'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedCategory('All');
                }}
                style={{
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: activeTab === tab ? '#004D71' : 'transparent',
                  color: activeTab === tab ? '#ffffff' : '#6b7280',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {tab === 'tests' ? 'Lab Tests' : 'Health Packages'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Subtitle */}
        <p
          style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '2rem',
            fontWeight: 500,
          }}
        >
          {activeTab === 'tests'
            ? 'Browse our comprehensive range of lab tests from verified partners'
            : 'Curated health packages designed for your wellness journey'}
        </p>

        {/* Category Filters (only for Lab Tests tab) */}
        {activeTab === 'tests' && (
          <div
            className="category-filters"
            style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '2rem',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
              scrollBehavior: 'smooth',
            }}
          >
            {['All', ...categories].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '0.4rem 0.75rem',
                  border: selectedCategory === category ? 'none' : '1px solid #e5e7eb',
                  borderRadius: '20px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor:
                    selectedCategory === category ? '#004D71' : '#ffffff',
                  color: selectedCategory === category ? '#ffffff' : '#374151',
                  whiteSpace: 'nowrap',
                  fontFamily: "'DM Sans', sans-serif",
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span>{categoryEmojis[category] || '📋'}</span>
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Results Count */}
        <p
          style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '2rem',
            fontWeight: 500,
          }}
        >
          {activeTab === 'tests' ? (
            <>
              Showing{' '}
              <span style={{ fontWeight: 700, color: '#0d2d4e' }}>
                {isFiltering ? filteredTests.length : `Top ${Math.min(displayedTests.length, filteredTests.length)}`}
              </span>{' '}
              {isFiltering ? 'lab tests' : `of ${filteredTests.length} lab tests`}
            </>
          ) : (
            <>
              Showing{' '}
              <span style={{ fontWeight: 700, color: '#0d2d4e' }}>
                {filteredPackages.length}
              </span>{' '}
              health packages
            </>
          )}
        </p>

        {/* Card Grid */}
        {activeTab === 'tests' ? (
          <>
          <div
            className="card-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {displayedTests.map((test) => {
              const { minPrice, maxPrice } = getTestPriceRange(test);
              return (
                <TestCard
                  key={test.id}
                  id={test.id}
                  name={test.name}
                  category={test.category}
                  sampleType={test.sampleType}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  reportTime={test.reportTime}
                  homeCollection={test.homeCollection}
                  slug={test.slug}
                />
              );
            })}
          </div>
          {/* View All Tests Button */}
          {hasMoreTests && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button
                onClick={() => setShowAllTests(true)}
                style={{
                  padding: '0.875rem 2.5rem',
                  backgroundColor: '#004D71',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '15px',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0d2d4e'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#004D71'; }}
              >
                View All {filteredTests.length} Lab Tests
              </button>
            </div>
          )}
        </>
        ) : (
          <div
            className="card-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {packageCardProps.map((pkg) => (
              <PackageCard
                key={pkg.id}
                id={pkg.id}
                name={pkg.name}
                description={pkg.description}
                testCount={pkg.testCount}
                includedTests={pkg.includedTests}
                originalPrice={pkg.originalPrice}
                discountedPrice={pkg.discountedPrice}
                discountPercentage={pkg.discountPercentage}
                isPopular={pkg.isPopular}
                slug={pkg.slug}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === 'tests' && filteredTests.length === 0) ||
          (activeTab === 'packages' && filteredPackages.length === 0)) && (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
            }}
          >
            <p
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#6b7280',
                margin: '0 0 1rem 0',
              }}
            >
              No {activeTab === 'tests' ? 'tests' : 'packages'} found
            </p>
            <p
              style={{
                fontSize: '14px',
                color: '#9ca3af',
                margin: 0,
              }}
            >
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>

      {/* Bottom CTA Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #004D71 0%, #0d2d4e 100%)',
          padding: '3rem 1.5rem',
          marginTop: '3rem',
        }}
      >
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <h2
            className="bottom-cta-heading"
            style={{
              fontSize: '28px',
              fontWeight: 900,
              color: '#ffffff',
              margin: '0 0 1rem 0',
            }}
          >
            Need Help Choosing?
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'rgba(255, 255, 255, 0.85)',
              margin: '0 0 2rem 0',
              lineHeight: 1.6,
            }}
          >
            Our diagnostic experts are ready to help you select the right tests and packages
            based on your health needs. Contact us anytime.
          </p>
          <a
            href="tel:+923000000000"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '18px',
              fontWeight: 700,
              color: '#059669',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#047857';
              e.currentTarget.style.transform = 'translateX(4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#059669';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <svg
              style={{
                width: '24px',
                height: '24px',
              }}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            +92 (300) 000-0000
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { labTests } from '@/app/data/tests';
import { getLabById } from '@/app/data/labs';
import Breadcrumb from '@/app/components/Breadcrumb';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getSymptomIcon(iconName: string): string {
  const icons: { [key: string]: string } = {
    Zap: '⚡',
    AlertCircle: '⚠️',
    Heart: '❤️',
    Thermometer: '🌡️',
    AlertTriangle: '🚨',
    Droplet: '💧',
    Eye: '👁️',
  };
  return icons[iconName] || '📌';
}

interface BookingLab {
  labName: string;
  labId: string;
  price: number;
}

export default function LabTestDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const test = labTests.find(t => t.slug === slug);
  const [activeTab, setActiveTab] = useState('labs');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('today');
  const labsRef = useRef<HTMLDivElement>(null);
  const [bookingModal, setBookingModal] = useState<BookingLab | null>(null);
  const [bookingForm, setBookingForm] = useState({ fullName: '', phone: '', city: '', date: '', slot: 'morning', homeCollection: false });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  if (!test) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>
            Test Not Found
          </h1>
          <p style={{ color: '#4b5563', marginBottom: '1.5rem' }}>
            The lab test you're looking for doesn't exist.
          </p>
          <Link
            href="/diagnostic"
            style={{
              color: '#004D71',
              fontWeight: '600',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Back to All Tests
          </Link>
        </div>
      </div>
    );
  }

  // Get unique lab prices for this test, sorted with Marham first
  const labPricesMap = new Map(test.labPrices.map(lp => [lp.labId, lp]));
  const uniqueLabs = Array.from(labPricesMap.entries())
    .map(([labId, price]) => ({
      lab: getLabById(labId),
      price,
    }))
    .filter(item => item.lab)
    .sort((a, b) => {
      // Marham Lab (official) always on top
      if (a.lab?.isOfficial && !b.lab?.isOfficial) return -1;
      if (!a.lab?.isOfficial && b.lab?.isOfficial) return 1;
      return 0;
    });

  const tabs = [
    { id: 'labs', label: 'Labs' },
    { id: 'about', label: 'About' },
    { id: 'preparation', label: 'Preparation' },
    { id: 'normal-range', label: 'Normal Range' },
    { id: 'symptoms', label: 'Symptoms' },
    { id: 'faq', label: 'FAQ' },
  ];

  // Scroll-spy behavior
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -66%',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id) setActiveTab(id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    const section = document.getElementById(tabId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookNow = () => {
    if (labsRef.current) {
      labsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openBookingModal = (labName: string, labId: string, price: number) => {
    setBookingModal({ labName, labId, price });
    setBookingSubmitted(false);
    setFormErrors({});
    setBookingForm({ fullName: '', phone: '', city: '', date: '', slot: 'morning', homeCollection: false });
  };

  const validateBooking = () => {
    const errors: { [key: string]: string } = {};
    if (!bookingForm.fullName.trim()) errors.fullName = 'Name is required';
    if (!bookingForm.phone.trim()) errors.phone = 'Phone is required';
    else if (!/^(03\d{9}|92\d{10}|\+92\d{10})$/.test(bookingForm.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter valid Pakistani number (03XXXXXXXXX)';
    if (!bookingForm.city) errors.city = 'Please select a city';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const submitBooking = () => {
    if (validateBooking()) {
      setBookingSubmitted(true);
    }
  };

  const minPrice = Math.min(...test.labPrices.map(lp => lp.price));
  const popularTests = test.popularTests ? labTests.filter(t => test.popularTests?.includes(t.slug)).slice(0, 4) : [];
  const maxPrice = Math.max(...test.labPrices.map(lp => lp.price));

  // JSON-LD Structured Data
  const medicalTestSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalTest',
    name: test.name,
    alternateName: [test.shortName, ...(test.alsoKnownAs || [])],
    description: test.description,
    url: `https://marham.pk/diagnostic/${test.slug}`,
    usedToDiagnose: (test.diseases || []).map(d => ({ '@type': 'MedicalCondition', name: d })),
    normalRange: test.normalRange?.map(r => `${r.component}: Male ${r.male}, Female ${r.female}`).join('; '),
    bodyLocation: test.sampleType,
    medicineSystem: 'WesternConventional',
    relevantSpecialty: { '@type': 'MedicalSpecialty', name: test.category },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: minPrice,
      highPrice: maxPrice,
      priceCurrency: 'PKR',
      offerCount: uniqueLabs.length,
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: 'Marham',
      url: 'https://marham.pk',
    },
  };

  const faqSchema = test.faqs && test.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: test.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Marham', item: 'https://marham.pk' },
      { '@type': 'ListItem', position: 2, name: 'Lab Tests', item: 'https://marham.pk/diagnostic' },
      { '@type': 'ListItem', position: 3, name: test.category, item: 'https://marham.pk/diagnostic' },
      { '@type': 'ListItem', position: 4, name: test.name, item: `https://marham.pk/diagnostic/${test.slug}` },
    ],
  };

  return (
    <div className="detail-page-wrapper" style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalTestSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '1rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <Breadcrumb
            items={[
              { label: 'Marham', href: '/' },
              { label: 'Labs', href: '/diagnostic' },
              { label: test.category, href: '/diagnostic' },
              { label: test.name, href: '' },
            ]}
          />
        </div>
      </div>

      {/* Sticky Tab Navigation */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 190,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ overflowX: 'auto', overflowY: 'hidden', scrollBehavior: 'smooth' }}>
            <div
              style={{
                display: 'flex',
                gap: '0.25rem',
                minWidth: 'max-content',
                padding: '0.5rem 0',
              }}
            >
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  style={{
                    padding: '0.625rem 1rem',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    whiteSpace: 'nowrap',
                    border: activeTab === tab.id ? 'none' : '1px solid #e2e8f0',
                    backgroundColor: activeTab === tab.id ? '#004D71' : '#ffffff',
                    color: activeTab === tab.id ? '#ffffff' : '#0d2d4e',
                    borderRadius: '9999px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: activeTab === tab.id ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                    }
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section
        style={{
          padding: '3rem 0',
          backgroundColor: '#ffffff',
          backgroundImage: 'linear-gradient(to bottom, #ffffff, #f0f8ff)',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <div className="detail-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
            {/* Left: Gradient Box */}
            <div
              className="detail-hero-image"
              style={{
                backgroundImage: 'linear-gradient(135deg, #004D71 0%, #0d2d4e 100%)',
                borderRadius: '0.75rem',
                padding: '3rem 2rem',
                height: '360px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <svg
                style={{ width: '80px', height: '80px', marginBottom: '1rem', opacity: 0.8 }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, textAlign: 'center', lineHeight: '1.5' }}>
                {test.sampleType}
              </p>
            </div>

            {/* Right: Test Details */}
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#e6f2f7',
                    color: '#004D71',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    padding: '0.375rem 1rem',
                    borderRadius: '9999px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  {test.category}
                </span>
              </div>

              <h1
                className="hero-heading"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: '#0d2d4e',
                  marginBottom: '0.5rem',
                  lineHeight: '1.2',
                }}
              >
                {test.name}
              </h1>

              {/* Also Known As */}
              {test.alsoKnownAs && test.alsoKnownAs.length > 0 && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 0.4rem 0' }}>
                    Also Known As
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: 0, lineHeight: 1.6 }}>
                    {test.alsoKnownAs.join(' · ')}
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.125rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      style={{ width: '1.125rem', height: '1.125rem', color: '#f59e0b' }}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span style={{ fontSize: '0.875rem', color: '#059669', fontWeight: '600', backgroundColor: '#dcfce7', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>
                  Marham Verified
                </span>
              </div>

              <div className="info-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div
                  style={{
                    backgroundColor: '#e5e7eb',
                    color: '#4b5563',
                    fontSize: '0.8rem',
                    fontWeight: '500',
                    padding: '0.4rem 0.9rem',
                    borderRadius: '9999px',
                  }}
                >
                  {test.sampleType.split('(')[0].trim()}
                </div>
                {test.homeCollection && (
                  <div style={{ backgroundColor: '#dcfce7', color: '#15803d', fontSize: '0.8rem', fontWeight: '500', padding: '0.4rem 0.9rem', borderRadius: '9999px' }}>
                    Home Collection
                  </div>
                )}
                <div style={{ backgroundColor: '#fef3c7', color: '#92400e', fontSize: '0.8rem', fontWeight: '500', padding: '0.4rem 0.9rem', borderRadius: '9999px' }}>
                  Report in {test.reportTime}
                </div>
                {test.fastingRequired && (
                  <div style={{ backgroundColor: '#fed7aa', color: '#9a3412', fontSize: '0.8rem', fontWeight: '500', padding: '0.4rem 0.9rem', borderRadius: '9999px' }}>
                    Fasting 12h
                  </div>
                )}
              </div>

              <div className="price-cta-bar" style={{ backgroundColor: '#004D71', color: '#ffffff', padding: '1.25rem', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '0.75rem', opacity: 0.9, marginBottom: '0.25rem' }}>Starting from</p>
                  <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>PKR {minPrice.toLocaleString()}</p>
                </div>
                <button
                  onClick={handleBookNow}
                  style={{
                    backgroundColor: '#059669',
                    color: '#ffffff',
                    fontWeight: '600',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.4rem',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    transition: 'background-color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#047857';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#059669';
                  }}
                >
                  Book a Test
                </button>
              </div>

              <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '1rem', textAlign: 'right' }}>
                📞 Call 03001234567 for help
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '3rem 0' }}>
        <div className="detail-content-wrapper" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem' }}>
          {/* Labs Section - FIRST */}
          <section id="labs" ref={labsRef} style={{ marginBottom: '3rem', scrollMarginTop: '120px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                Available Labs ({uniqueLabs.length})
              </h2>
              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Compare prices below</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {uniqueLabs.map((item) => (
                <div
                  key={item.lab?.id}
                  style={{
                    border: item.lab?.isOfficial ? '2px solid #004D71' : '1px solid #e2e8f0',
                    borderRadius: '0.625rem',
                    padding: item.lab?.isOfficial ? '0.875rem' : '0.75rem',
                    backgroundColor: item.lab?.isOfficial ? '#f0f8ff' : '#ffffff',
                    transition: 'box-shadow 0.2s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 77, 113, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Row 1: Avatar + Lab Name + Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.5rem' }}>
                    {/* Lab Avatar */}
                    <div
                      style={{
                        backgroundColor: item.lab?.isOfficial ? '#004D71' : '#e0e7ff',
                        color: item.lab?.isOfficial ? '#ffffff' : '#004D71',
                        width: '2.25rem',
                        height: '2.25rem',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        flexShrink: 0,
                      }}
                    >
                      {item.lab?.name.charAt(0)}
                    </div>

                    {/* Lab Name & Rating */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '0.875rem', fontWeight: '700', color: '#0d2d4e', margin: 0 }}>
                          {item.lab?.name}
                        </h3>
                        {item.lab?.isOfficial && (
                          <span style={{ fontSize: '0.575rem', fontWeight: 'bold', color: '#ffffff', backgroundColor: '#059669', padding: '0.125rem 0.375rem', borderRadius: '9999px', whiteSpace: 'nowrap' }}>
                            RECOMMENDED
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginTop: '0.125rem' }}>
                        <span style={{ fontSize: '0.7rem', color: '#f59e0b' }}>{'★'.repeat(Math.floor(item.lab?.rating || 0))}</span>
                        <span style={{ fontSize: '0.65rem', color: '#9ca3af' }}>{item.lab?.rating}</span>
                        <span style={{ fontSize: '0.65rem', color: '#d1d5db' }}>|</span>
                        <span style={{ fontSize: '0.65rem', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.lab?.locations}</span>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Tags */}
                  {item.lab?.tags && item.lab.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', paddingLeft: '2.875rem', marginBottom: '0.5rem' }}>
                      {item.lab.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          style={{
                            backgroundColor: '#f0fdf4',
                            color: '#059669',
                            fontSize: '0.625rem',
                            fontWeight: '500',
                            padding: '0.15rem 0.4rem',
                            borderRadius: '0.25rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          ✓ {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Row 3: Price (left) + Book Button (right) */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '2.875rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#004D71', whiteSpace: 'nowrap' }}>
                      PKR {item.price.price.toLocaleString()}
                    </span>

                    <button
                      onClick={() => openBookingModal(item.lab?.name || '', item.lab?.id || '', item.price.price)}
                      style={{
                        backgroundColor: '#004D71',
                        color: '#ffffff',
                        fontWeight: '600',
                        padding: '0.4rem 0.875rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.775rem',
                        whiteSpace: 'nowrap',
                        transition: 'background-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0d2d4e'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#004D71'; }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section id="about" style={{ marginBottom: '4rem', scrollMarginTop: '120px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#0d2d4e', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                ℹ️
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                What is {test.name}{test.name.includes(test.shortName) ? '' : ` (${test.shortName})`}?
              </h2>
            </div>
            <p style={{ color: '#4b5563', lineHeight: '1.75', fontSize: '1rem', margin: '0' }}>
              {test.description}
            </p>

            {test.normalRange && test.normalRange.length > 0 && (
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#0d2d4e', marginBottom: '1rem' }}>
                  What does this test measure?
                </h3>
                <ul style={{ margin: '0', paddingLeft: '1.5rem', color: '#4b5563', lineHeight: '1.75' }}>
                  {test.normalRange.map((range, idx) => (
                    <li key={idx} style={{ marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '500', color: '#0d2d4e' }}>{range.component}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Why is this test performed */}
          <section style={{ marginBottom: '4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#dc2626', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                ❓
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                Why is {test.name} Test Performed?
              </h2>
            </div>
            <ul style={{ color: '#4b5563', lineHeight: '1.75', fontSize: '1rem', margin: '0', paddingLeft: '1.5rem' }}>
              {test.whyPerformed.map((reason, idx) => (
                <li key={idx} style={{ marginBottom: '0.75rem' }}>
                  {reason}
                </li>
              ))}
            </ul>
          </section>

          {/* Diseases Detection */}
          {test.diseases && test.diseases.length > 0 && (
            <section style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ backgroundColor: '#7c3aed', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  🔬
                </div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                  What Diseases Can Be Detected?
                </h2>
              </div>
              <div className="disease-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {test.diseases.map((disease, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: '#e6f2f7',
                      color: '#004D71',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '9999px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#004D71';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#e6f2f7';
                      e.currentTarget.style.color = '#004D71';
                    }}
                  >
                    {disease}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Preparation Section */}
          <section id="preparation" style={{ marginBottom: '4rem', scrollMarginTop: '120px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#059669', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                ✅
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                How to Prepare
              </h2>
            </div>
            <ul style={{ color: '#4b5563', lineHeight: '1.75', fontSize: '1rem', margin: '0', paddingLeft: '1.5rem' }}>
              {test.preparation.map((prep, idx) => (
                <li key={idx} style={{ marginBottom: '0.75rem' }}>
                  {prep}
                </li>
              ))}
            </ul>
          </section>

          {/* Normal Range Section */}
          <section id="normal-range" style={{ marginBottom: '4rem', scrollMarginTop: '120px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#0891b2', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                📊
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                {test.shortName} Normal Range
              </h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="normal-range-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ padding: '0.875rem', textAlign: 'left', fontWeight: 'bold', color: '#0d2d4e' }}>
                      Component
                    </th>
                    <th style={{ padding: '0.875rem', textAlign: 'center', fontWeight: 'bold', color: '#0d2d4e' }}>
                      Male
                    </th>
                    <th style={{ padding: '0.875rem', textAlign: 'center', fontWeight: 'bold', color: '#0d2d4e' }}>
                      Female
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {test.normalRange.map((range, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: '1px solid #e5e7eb',
                        backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f9fafb',
                      }}
                    >
                      <td style={{ padding: '0.875rem', color: '#374151', fontWeight: '500' }}>
                        {range.component}
                      </td>
                      <td style={{ padding: '0.875rem', textAlign: 'center', color: '#4b5563' }}>
                        {range.shared ? range.male : range.male}
                      </td>
                      <td style={{ padding: '0.875rem', textAlign: 'center', color: '#4b5563' }}>
                        {range.shared ? range.male : range.female}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Symptoms Section */}
          {test.symptoms && test.symptoms.length > 0 && (
            <section id="symptoms" style={{ marginBottom: '4rem', scrollMarginTop: '120px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ backgroundColor: '#ea580c', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  🩺
                </div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                  Symptoms That May Require This Test
                </h2>
              </div>
              <div className="symptoms-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
                {test.symptoms.map((symptom, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: symptom.bgColor || '#f3f4f6',
                      padding: '1.5rem',
                      borderRadius: '0.75rem',
                      textAlign: 'center',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
                      {getSymptomIcon(symptom.icon)}
                    </div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '500', color: '#1f2937', margin: '0' }}>
                      {symptom.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Report Time Section */}
          <section style={{ marginBottom: '4rem', backgroundColor: '#f0f8ff', padding: '2rem', borderRadius: '0.75rem', borderLeft: '4px solid #004D71' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0d2d4e', marginBottom: '1rem', margin: '0 0 1rem 0' }}>
              📋 Report Time
            </h3>
            <p style={{ color: '#4b5563', lineHeight: '1.75', fontSize: '1rem', margin: '0' }}>
              Your lab results will be delivered within <span style={{ fontWeight: '600', color: '#004D71' }}>{test.reportTime}</span> of sample collection. Most results are delivered to your Marham account, and you can also download them as a PDF.
            </p>
          </section>

          {/* FAQ Section */}
          {test.faqs && test.faqs.length > 0 && (
            <section id="faq" style={{ marginBottom: '4rem', scrollMarginTop: '120px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ backgroundColor: '#8b5cf6', color: '#ffffff', width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  💬
                </div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0' }}>
                  Frequently Asked Questions
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {test.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '1.25rem',
                        backgroundColor: '#ffffff',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'background-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        if (expandedFAQ !== idx) {
                          e.currentTarget.style.backgroundColor = '#f9fafb';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (expandedFAQ !== idx) {
                          e.currentTarget.style.backgroundColor = '#ffffff';
                        }
                      }}
                    >
                      <span style={{ fontWeight: '600', color: '#0d2d4e', fontSize: '1rem' }}>
                        {faq.question}
                      </span>
                      <svg
                        style={{
                          width: '1.5rem',
                          height: '1.5rem',
                          color: '#004D71',
                          transform: expandedFAQ === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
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
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </button>
                    {expandedFAQ === idx && (
                      <div
                        className="faq-answer"
                        style={{
                          padding: '1.25rem',
                          backgroundColor: '#f9fafb',
                          borderTop: '1px solid #e2e8f0',
                          color: '#4b5563',
                          lineHeight: '1.75',
                          fontSize: '1rem',
                        }}
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Medical Disclaimer */}
          <section style={{ marginBottom: '4rem', backgroundColor: '#fef3c7', padding: '1.5rem', borderRadius: '0.5rem', borderLeft: '4px solid #ea580c' }}>
            <p style={{ fontSize: '0.95rem', color: '#92400e', margin: '0', lineHeight: '1.6', fontWeight: '500' }}>
              ⚠️ <strong>Medical Disclaimer:</strong> This information is for educational purposes only and should not replace professional medical advice. Always consult with a healthcare provider before making any health decisions.
            </p>
          </section>

          {/* Popular Tests */}
          {popularTests && popularTests.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0d2d4e', marginBottom: '1.5rem' }}>
                Popular Tests
              </h2>
              <div className="popular-tests-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
                {popularTests.map((popTest) => (
                  <Link
                    key={popTest.id}
                    href={`/diagnostic/${popTest.slug}`}
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.75rem',
                      padding: '1.5rem',
                      backgroundColor: '#ffffff',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      display: 'block',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 77, 113, 0.1)';
                      e.currentTarget.style.borderColor = '#004D71';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#004D71', backgroundColor: '#e6f2f7', padding: '0.3rem 0.6rem', borderRadius: '9999px', display: 'inline-block', marginBottom: '0.75rem' }}>
                      {popTest.category}
                    </span>
                    <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#0d2d4e', marginBottom: '0.5rem', margin: '0.75rem 0 0.5rem 0' }}>
                      {popTest.name}
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0' }}>
                      from PKR {Math.min(...popTest.labPrices.map(lp => lp.price)).toLocaleString()}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="mobile-sticky-cta" style={{ display: 'none', position: 'fixed', bottom: '0', left: '0', right: '0', backgroundColor: '#004D71', color: '#ffffff', padding: '0.875rem 1.25rem', zIndex: '9999', boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ flex: '1' }}>
            <p style={{ fontSize: '0.7rem', opacity: 0.85, margin: '0', letterSpacing: '0.02em' }}>Starting from</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0.125rem 0 0 0' }}>PKR {minPrice.toLocaleString()}</p>
          </div>
          <button
            onClick={handleBookNow}
            style={{
              backgroundColor: '#059669',
              color: '#ffffff',
              fontWeight: '700',
              padding: '0.7rem 1.75rem',
              borderRadius: '0.4rem',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.95rem',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {bookingModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          {/* Backdrop */}
          <div
            onClick={() => setBookingModal(null)}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}
          />

          {/* Modal Content */}
          <div
            className="booking-modal"
            style={{
              position: 'relative',
              backgroundColor: '#ffffff',
              borderRadius: '1.25rem 1.25rem 0 0',
              width: '100%',
              maxWidth: '520px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.2)',
              animation: 'slideUp 0.3s ease-out',
            }}
          >
            {/* Drag Handle */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '0.75rem 0 0' }}>
              <div style={{ width: '40px', height: '4px', backgroundColor: '#d1d5db', borderRadius: '2px' }} />
            </div>

            {!bookingSubmitted ? (
              <div style={{ padding: '0.5rem 1.5rem 1.5rem' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.25rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0 0 0.25rem 0' }}>
                      Book Your Test
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#6b7280', margin: 0 }}>Fill in details to confirm booking</p>
                  </div>
                  <button
                    onClick={() => setBookingModal(null)}
                    style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#9ca3af', padding: '0.25rem' }}
                  >
                    ×
                  </button>
                </div>

                {/* Selected Test & Lab Summary */}
                <div style={{
                  backgroundColor: '#f0f8ff',
                  border: '1px solid #bae6fd',
                  borderRadius: '0.625rem',
                  padding: '1rem',
                  marginBottom: '1.25rem',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#004D71', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Test</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0d2d4e', margin: '0 0 0.2rem 0' }}>{test.name}</p>
                      <p style={{ fontSize: '0.8rem', color: '#6b7280', margin: 0 }}>{bookingModal.labName}</p>
                    </div>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#004D71', margin: 0 }}>
                      PKR {bookingModal.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {/* Full Name */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.375rem' }}>
                      Full Name <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmed Khan"
                      value={bookingForm.fullName}
                      onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: formErrors.fullName ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '0.9rem',
                        boxSizing: 'border-box',
                        fontFamily: 'inherit',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => { if (!formErrors.fullName) e.currentTarget.style.borderColor = '#004D71'; }}
                      onBlur={(e) => { if (!formErrors.fullName) e.currentTarget.style.borderColor = '#d1d5db'; }}
                    />
                    {formErrors.fullName && <p style={{ fontSize: '0.75rem', color: '#ef4444', margin: '0.25rem 0 0' }}>{formErrors.fullName}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.375rem' }}>
                      Phone Number <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="03XXXXXXXXX"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: formErrors.phone ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '0.9rem',
                        boxSizing: 'border-box',
                        fontFamily: 'inherit',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => { if (!formErrors.phone) e.currentTarget.style.borderColor = '#004D71'; }}
                      onBlur={(e) => { if (!formErrors.phone) e.currentTarget.style.borderColor = '#d1d5db'; }}
                    />
                    {formErrors.phone && <p style={{ fontSize: '0.75rem', color: '#ef4444', margin: '0.25rem 0 0' }}>{formErrors.phone}</p>}
                  </div>

                  {/* City & Date Row */}
                  <div className="booking-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.375rem' }}>
                        City <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <select
                        value={bookingForm.city}
                        onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: formErrors.city ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box',
                          fontFamily: 'inherit',
                          backgroundColor: '#ffffff',
                          outline: 'none',
                        }}
                      >
                        <option value="">Select City</option>
                        <option value="lahore">Lahore</option>
                        <option value="karachi">Karachi</option>
                        <option value="islamabad">Islamabad</option>
                        <option value="rawalpindi">Rawalpindi</option>
                        <option value="multan">Multan</option>
                        <option value="peshawar">Peshawar</option>
                        <option value="faisalabad">Faisalabad</option>
                      </select>
                      {formErrors.city && <p style={{ fontSize: '0.75rem', color: '#ef4444', margin: '0.25rem 0 0' }}>{formErrors.city}</p>}
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.375rem' }}>
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '0.9rem',
                          boxSizing: 'border-box',
                          fontFamily: 'inherit',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* Time Slot Selection */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      Preferred Time Slot
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {[
                        { id: 'morning', label: 'Morning', sub: '8AM - 12PM' },
                        { id: 'afternoon', label: 'Afternoon', sub: '12PM - 4PM' },
                        { id: 'evening', label: 'Evening', sub: '4PM - 8PM' },
                      ].map(slot => (
                        <button
                          key={slot.id}
                          onClick={() => setBookingForm({ ...bookingForm, slot: slot.id })}
                          style={{
                            flex: 1,
                            padding: '0.6rem 0.5rem',
                            border: bookingForm.slot === slot.id ? '2px solid #004D71' : '1px solid #d1d5db',
                            borderRadius: '0.5rem',
                            backgroundColor: bookingForm.slot === slot.id ? '#f0f8ff' : '#ffffff',
                            cursor: 'pointer',
                            textAlign: 'center',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div style={{ fontSize: '0.8rem', fontWeight: '600', color: bookingForm.slot === slot.id ? '#004D71' : '#374151' }}>{slot.label}</div>
                          <div style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '0.15rem' }}>{slot.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Home Collection Toggle */}
                  {test.homeCollection && (
                    <div
                      onClick={() => setBookingForm({ ...bookingForm, homeCollection: !bookingForm.homeCollection })}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.875rem',
                        border: bookingForm.homeCollection ? '2px solid #059669' : '1px solid #d1d5db',
                        borderRadius: '0.5rem',
                        backgroundColor: bookingForm.homeCollection ? '#f0fdf4' : '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{
                        width: '1.25rem',
                        height: '1.25rem',
                        borderRadius: '0.25rem',
                        border: bookingForm.homeCollection ? '2px solid #059669' : '2px solid #d1d5db',
                        backgroundColor: bookingForm.homeCollection ? '#059669' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontSize: '0.75rem',
                        flexShrink: 0,
                      }}>
                        {bookingForm.homeCollection && '✓'}
                      </div>
                      <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#0d2d4e', margin: 0 }}>Home Sample Collection</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0.15rem 0 0' }}>Our phlebotomist will visit your home</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={submitBooking}
                  style={{
                    width: '100%',
                    marginTop: '1.25rem',
                    padding: '1rem',
                    backgroundColor: '#059669',
                    color: '#ffffff',
                    fontWeight: '700',
                    fontSize: '1rem',
                    border: 'none',
                    borderRadius: '0.625rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                    letterSpacing: '0.3px',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#047857'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#059669'; }}
                >
                  Confirm Booking — PKR {bookingModal.price.toLocaleString()}
                </button>

                {/* Trust indicators */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  {['Verified Labs', 'Secure Booking', 'Free Follow-up'].map(item => (
                    <span key={item} style={{ fontSize: '0.7rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span style={{ color: '#059669' }}>✓</span> {item}
                    </span>
                  ))}
                </div>

                {/* Helpline */}
                <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', margin: '0.75rem 0 0' }}>
                  Need help? Call <span style={{ color: '#004D71', fontWeight: '600' }}>0311-1222398</span>
                </p>
              </div>
            ) : (
              /* Success State */
              <div style={{ padding: '2rem 1.5rem 2.5rem', textAlign: 'center' }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: '50%',
                  backgroundColor: '#dcfce7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem',
                  fontSize: '1.75rem',
                }}>
                  ✓
                </div>
                <h3 style={{ fontSize: '1.375rem', fontWeight: 'bold', color: '#0d2d4e', margin: '0 0 0.5rem' }}>
                  Booking Confirmed!
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0 0 1.5rem', lineHeight: 1.6 }}>
                  Thank you, <strong>{bookingForm.fullName}</strong>. Our team will call you at <strong>{bookingForm.phone}</strong> to finalize your <strong>{test.name}</strong> appointment with {bookingModal.labName}.
                </p>
                <div style={{
                  backgroundColor: '#f0f8ff',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  marginBottom: '1.5rem',
                  textAlign: 'left',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Test</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#0d2d4e' }}>{test.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Lab</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#0d2d4e' }}>{bookingModal.labName}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Amount</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#004D71' }}>PKR {bookingModal.price.toLocaleString()}</span>
                  </div>
                  {bookingForm.homeCollection && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Collection</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#059669' }}>Home Visit</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setBookingModal(null)}
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    backgroundColor: '#004D71',
                    color: '#ffffff',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

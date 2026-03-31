'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { healthPackages, getPackageBySlug } from '@/app/data/packages';
import { labTests } from '@/app/data/tests';
import type { LabTest } from '@/app/data/types';

export default function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const packageData = getPackageBySlug(resolvedParams.slug);
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [discountCode, setDiscountCode] = useState('');
  const [patientDetails, setPatientDetails] = useState({
    fullName: '',
    phone: '',
    city: '',
    preferredDate: '',
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  if (!packageData) {
    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px', color: '#0d2d4e' }}>
          Package Not Found
        </h1>
        <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
          Sorry, we couldn't find the package you're looking for.
        </p>
        <Link
          href="/diagnostic"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            backgroundColor: '#004D71',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          ← All Packages
        </Link>
      </div>
    );
  }

  // Get all included tests
  const includedTests = packageData.testsIncluded
    .map((testId) => labTests.find((t) => t.id === testId || t.slug === testId))
    .filter(Boolean) as LabTest[];

  // Get minimum price for each test from labPrices
  const getMinTestPrice = (test: LabTest) => {
    if (test.labPrices && test.labPrices.length > 0) {
      return Math.min(...test.labPrices.map((lp) => lp.price));
    }
    return 0;
  };

  // Calculate selected tests total
  const selectedTestsTotal = selectedTests.reduce((sum, testId) => {
    const test = includedTests.find((t) => t.id === testId);
    if (test) {
      sum += getMinTestPrice(test);
    }
    return sum;
  }, 0);

  // Format price as PKR
  const formatPrice = (price: number) => {
    return 'PKR ' + price.toLocaleString('en-PK');
  };

  // Check if any test requires fasting
  const requiresFasting = includedTests.some((t) => t.fastingRequired);

  // Check if home collection is available for all
  const homeCollectionAvailable = includedTests.every((t) => t.homeCollection);

  // Get unique disease tags from all tests
  const diseasesList = Array.from(
    new Set(includedTests.flatMap((t) => t.diseases || []))
  );

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      {/* Back Link */}
      <div style={{ padding: '16px 20px', backgroundColor: 'white' }}>
        <Link
          href="/diagnostic"
          style={{
            color: '#004D71',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: '500',
          }}
        >
          ← All Packages
        </Link>
      </div>

      {/* Hero Section with Teal Gradient */}
      <div
        style={{
          background: 'linear-gradient(135deg, #004D71 0%, #0d2d4e 100%)',
          color: 'white',
          padding: '40px 20px',
          marginBottom: '40px',
        }}
      >
        <div
          className="price-cta-bar"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '40px',
          }}
        >
          {/* Left side: Package info */}
          <div style={{ flex: 1 }}>
            {/* Category Badge */}
            <div
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                padding: '6px 16px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                marginBottom: '16px',
                color: 'white',
              }}
            >
              {packageData.category}
            </div>

            {/* Package Name */}
            <h1
              className="hero-heading"
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginBottom: '24px',
                color: 'white',
                lineHeight: '1.3',
              }}
            >
              {packageData.name}
            </h1>

            {/* Chips */}
            <div className="info-chips" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: 'white',
                }}
              >
                <span>🧪</span>
                <span>{includedTests.length} tests</span>
              </div>
              {requiresFasting && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'rgba(217, 119, 6, 0.3)',
                    padding: '8px 14px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#fcd34d',
                  }}
                >
                  <span>⏱️</span>
                  <span>Fasting 12h required</span>
                </div>
              )}
              {homeCollectionAvailable && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    padding: '8px 14px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: 'white',
                  }}
                >
                  <span>📍</span>
                  <span>Home Collection</span>
                </div>
              )}
            </div>
          </div>

          {/* Right side: Pricing */}
          <div style={{ textAlign: 'right', minWidth: '280px' }}>
            <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>
              Starting from
            </div>
            <div style={{ fontSize: '42px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>
              {formatPrice(packageData.discountedPrice)}
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.8)' }}>
              Discount codes accepted
            </div>
            {packageData.discount > 0 && (
              <div
                style={{
                  marginTop: '12px',
                  fontSize: '13px',
                  color: '#fcd34d',
                  fontWeight: '600',
                }}
              >
                Save {packageData.discount}%
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="package-two-col"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr',
          gap: '40px',
          padding: '0 20px 40px',
        }}
      >
        {/* LEFT COLUMN */}
        <div>
          {/* What this panel screens for */}
          {diseasesList.length > 0 && (
            <div style={{ marginBottom: '40px' }}>
              <h2
                style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  marginBottom: '16px',
                  color: '#0d2d4e',
                }}
              >
                What this panel screens for
              </h2>
              <div className="disease-tags" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {diseasesList.map((disease) => (
                  <span
                    key={disease}
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#e0f2fe',
                      color: '#0369a1',
                      padding: '6px 12px',
                      borderRadius: '16px',
                      fontSize: '13px',
                      fontWeight: '500',
                    }}
                  >
                    {disease}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tests Included */}
          <div>
            <h2
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '16px',
                color: '#0d2d4e',
              }}
            >
              Tests Included ({includedTests.length}/{includedTests.length})
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {includedTests.map((test) => {
                const testPrice = getMinTestPrice(test);
                const isSelected = selectedTests.includes(test.id);

                return (
                  <div
                    key={test.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px',
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onClick={() => {
                      setSelectedTests((prev) =>
                        prev.includes(test.id)
                          ? prev.filter((id) => id !== test.id)
                          : [...prev, test.id]
                      );
                    }}
                  >
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={isSelected}
                      readOnly
                      style={{
                        width: '18px',
                        height: '18px',
                        cursor: 'pointer',
                        accentColor: '#004D71',
                      }}
                    />

                    {/* Test Details */}
                    <div style={{ flex: 1 }}>
                      <h3
                        style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: '#0d2d4e',
                          marginBottom: '4px',
                        }}
                      >
                        {test.name}
                      </h3>
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                        }}
                      >
                        {test.category && (
                          <span
                            style={{
                              fontSize: '12px',
                              color: '#666',
                              backgroundColor: '#f3f4f6',
                              padding: '2px 8px',
                              borderRadius: '4px',
                            }}
                          >
                            {test.category}
                          </span>
                        )}
                        {test.fastingRequired && (
                          <span
                            style={{
                              fontSize: '12px',
                              color: '#d97706',
                              backgroundColor: '#fef3c7',
                              padding: '2px 8px',
                              borderRadius: '4px',
                            }}
                          >
                            Fasting Required
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div
                      style={{
                        textAlign: 'right',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#059669',
                      }}
                    >
                      {formatPrice(testPrice)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Sticky Sidebar */}
        <div>
          <div
            className="package-sidebar"
            style={{
              position: 'sticky',
              top: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Your Selection Card */}
            <div
              style={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '20px',
              }}
            >
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#0d2d4e',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Your Selection
              </h3>

              {/* Test Count & Price */}
              <div style={{ marginBottom: '16px' }}>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#666',
                    marginBottom: '4px',
                  }}
                >
                  {selectedTests.length} test{selectedTests.length !== 1 ? 's' : ''} selected
                </div>
                <div
                  style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#0d2d4e',
                  }}
                >
                  {formatPrice(selectedTestsTotal || packageData.discountedPrice)}
                </div>
              </div>
            </div>

            {/* Discount Code */}
            <div
              style={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '16px',
              }}
            >
              <div style={{ marginBottom: '12px' }}>
                <input
                  type="text"
                  placeholder="Enter discount code"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
              <button
                onClick={() => alert('Discount code applied: ' + discountCode)}
                style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#059669',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Apply
              </button>
            </div>

            {/* Patient Details Form */}
            <div
              style={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '20px',
              }}
            >
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#0d2d4e',
                  marginBottom: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Patient Details
              </h3>

              {/* Full Name */}
              <div style={{ marginBottom: '12px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '6px',
                  }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  value={patientDetails.fullName}
                  onChange={(e) =>
                    setPatientDetails({ ...patientDetails, fullName: e.target.value })
                  }
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: formErrors.fullName ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                  }}
                />
                {formErrors.fullName && <p style={{ fontSize: '12px', color: '#ef4444', margin: '4px 0 0' }}>{formErrors.fullName}</p>}
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '12px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '6px',
                  }}
                >
                  Phone *
                </label>
                <input
                  type="tel"
                  placeholder="03XXXXXXXXX"
                  value={patientDetails.phone}
                  onChange={(e) =>
                    setPatientDetails({ ...patientDetails, phone: e.target.value })
                  }
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: formErrors.phone ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                  }}
                />
                {formErrors.phone && <p style={{ fontSize: '12px', color: '#ef4444', margin: '4px 0 0' }}>{formErrors.phone}</p>}
              </div>

              {/* City */}
              <div style={{ marginBottom: '12px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '6px',
                  }}
                >
                  City
                </label>
                <select
                  value={patientDetails.city}
                  onChange={(e) =>
                    setPatientDetails({ ...patientDetails, city: e.target.value })
                  }
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: formErrors.city ? '1.5px solid #ef4444' : '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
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
                {formErrors.city && <p style={{ fontSize: '12px', color: '#ef4444', margin: '4px 0 0' }}>{formErrors.city}</p>}
              </div>

              {/* Preferred Date */}
              <div style={{ marginBottom: '16px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '6px',
                  }}
                >
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={patientDetails.preferredDate}
                  onChange={(e) =>
                    setPatientDetails({ ...patientDetails, preferredDate: e.target.value })
                  }
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            {/* Book Now Button */}
            {!bookingSubmitted ? (
              <button
                onClick={() => {
                  const errors: { [key: string]: string } = {};
                  if (!patientDetails.fullName.trim()) errors.fullName = 'Name is required';
                  if (!patientDetails.phone.trim()) errors.phone = 'Phone is required';
                  else if (!/^(03\d{9}|92\d{10}|\+92\d{10})$/.test(patientDetails.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter valid number (03XXXXXXXXX)';
                  if (!patientDetails.city) errors.city = 'Select a city';
                  setFormErrors(errors);
                  if (Object.keys(errors).length === 0) {
                    setBookingSubmitted(true);
                  }
                }}
                style={{
                  width: '100%',
                  padding: '16px',
                  backgroundColor: '#059669',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#047857'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#059669'; }}
              >
                Confirm Booking — {formatPrice(selectedTestsTotal || packageData.discountedPrice)}
              </button>
            ) : (
              <div style={{
                backgroundColor: '#f0fdf4',
                border: '2px solid #059669',
                borderRadius: '8px',
                padding: '20px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✓</div>
                <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0d2d4e', margin: '0 0 8px' }}>
                  Booking Confirmed!
                </h4>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 12px', lineHeight: 1.5 }}>
                  Thank you, <strong>{patientDetails.fullName}</strong>. Our team will call you at <strong>{patientDetails.phone}</strong> to finalize your appointment.
                </p>
                <button
                  onClick={() => {
                    setBookingSubmitted(false);
                    setPatientDetails({ fullName: '', phone: '', city: '', preferredDate: '' });
                    setSelectedTests([]);
                  }}
                  style={{
                    padding: '8px 20px',
                    backgroundColor: '#004D71',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Book Another
                </button>
              </div>
            )}

            {/* Helpline */}
            <div
              style={{
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: '8px',
                padding: '12px',
                textAlign: 'center',
                fontSize: '13px',
                color: '#0369a1',
              }}
            >
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Need Help?</div>
              <div>Call: 0311-1222398</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

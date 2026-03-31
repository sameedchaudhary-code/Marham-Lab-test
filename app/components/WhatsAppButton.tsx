'use client';

import { useState } from 'react';

export default function WhatsAppButton() {
  const [showBubble, setShowBubble] = useState(false);
  const phoneNumber = '923111222398';

  const handleWhatsAppClick = () => {
    const message = 'Hi, I need help with lab tests.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Chat bubble */}
      {showBubble && (
        <div
          style={{
            position: 'fixed',
            bottom: '80px',
            right: '24px',
            zIndex: 40,
            animation: 'fadeInSlide 0.3s ease-out',
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              padding: '1rem',
              maxWidth: '280px',
            }}
          >
            <p
              style={{
                fontSize: '14px',
                color: '#374151',
                margin: '0 0 0.5rem 0',
                fontWeight: 500,
              }}
            >
              Chat with us!
            </p>
            <p
              style={{
                fontSize: '12px',
                color: '#9ca3af',
                margin: 0,
              }}
            >
              We typically reply within minutes
            </p>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={(e) => {
          setShowBubble(true);
          e.currentTarget.style.backgroundColor = '#1fce50';
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,211,102,0.5)';
        }}
        onMouseLeave={(e) => {
          setShowBubble(false);
          e.currentTarget.style.backgroundColor = '#25d366';
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(37,211,102,0.4)';
        }}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 40,
          width: '56px',
          height: '56px',
          backgroundColor: '#25d366',
          border: 'none',
          borderRadius: '50%',
          boxShadow: '0 4px 12px rgba(37,211,102,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          padding: 0,
        }}
        aria-label="Chat with us on WhatsApp"
      >
        <svg
          style={{
            width: '28px',
            height: '28px',
            color: '#ffffff',
          }}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.905 1.208l-.345.192-3.582.934.952-3.468.196-.314A9.868 9.868 0 015.064 2.007 9.918 9.918 0 0114.97 11.944c0 5.464-4.457 9.922-9.98 9.922-1.668 0-3.297-.381-4.849-1.12l-.335-.16-3.476.931.951-3.501-.232-.374A9.879 9.879 0 012.04 11.944c0-5.466 4.457-9.923 9.98-9.923" />
        </svg>
      </button>

      <style>{`
        @keyframes fadeInSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

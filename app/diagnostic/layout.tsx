import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lab Tests & Health Packages | Marham',
  description:
    'Book lab tests and health packages from top laboratories across Pakistan. Home sample collection available with fast report times.',
  keywords:
    'lab tests, health packages, blood tests, diagnostic tests, home collection, Pakistan labs',
  openGraph: {
    title: 'Lab Tests & Health Packages | Marham',
    description:
      'Book lab tests and health packages from top laboratories across Pakistan.',
    type: 'website',
  },
};

export default function DiagnosticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import { Metadata, ResolvingMetadata } from 'next';
import { labTests } from '@/app/data/tests';

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const test = labTests.find(t => t.slug === slug);

  if (!test) {
    return {
      title: 'Lab Test Not Found | Marham',
      description: 'The lab test you are looking for does not exist.',
    };
  }

  const minPrice = Math.min(...test.labPrices.map(lp => lp.price));
  const labCount = new Set(test.labPrices.map(lp => lp.labId)).size;

  const altNames = test.alsoKnownAs?.slice(0, 3).join(', ') || '';
  const title = `${test.name} Test - Price PKR ${minPrice.toLocaleString()} | Book Online`;
  const description = `${test.name} test starting from PKR ${minPrice.toLocaleString()} in Pakistan.${altNames ? ` Also known as ${altNames}.` : ''} Compare prices from ${labCount} verified labs.${test.homeCollection ? ' Home sample collection available.' : ''} Results in ${test.reportTime}. Book online at Marham.`;

  return {
    title,
    description,
    keywords: [
      test.name,
      `${test.name} test`,
      `${test.name} test price`,
      `${test.name} test price in Pakistan`,
      test.shortName,
      `${test.shortName} test`,
      `${test.shortName} normal range`,
      `book ${test.shortName} online`,
      ...(test.alsoKnownAs || []),
      test.category,
      'lab test Pakistan',
      'home sample collection',
      'online lab booking',
      ...(test.diseases || []).slice(0, 5),
    ].join(', '),
    openGraph: {
      title: `${test.name} — From PKR ${minPrice.toLocaleString()} | Marham Labs`,
      description,
      type: 'website',
      url: `https://marham.pk/diagnostic/${test.slug}`,
      siteName: 'Marham',
    },
    twitter: {
      card: 'summary',
      title: `${test.name} Test — PKR ${minPrice.toLocaleString()} | Marham`,
      description: `Book ${test.shortName} test from PKR ${minPrice.toLocaleString()}. Compare prices, view normal ranges, book online.`,
    },
    alternates: {
      canonical: `https://marham.pk/diagnostic/${test.slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function LabTestDetailLayout({ children }: LayoutProps) {
  return <>{children}</>;
}

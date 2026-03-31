import { Metadata } from 'next';
import { getPackageBySlug } from '@/app/data/packages';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const packageData = getPackageBySlug(slug);

  if (!packageData) {
    return {
      title: 'Package Not Found',
      description: 'The requested health package could not be found.',
    };
  }

  return {
    title: `${packageData.name} - Diagnostic Packages | Marham`,
    description:
      packageData.description ||
      `Get ${packageData.name} diagnostic package at Marham. Book online for home collection and fast reports.`,
    openGraph: {
      title: packageData.name,
      description: packageData.description,
      type: 'website',
    },
  };
}

export default function PackageLayout({ children }: { children: React.ReactNode }) {
  return children;
}

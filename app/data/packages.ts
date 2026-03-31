import { HealthPackage } from './types';

export const healthPackages: HealthPackage[] = [
  {
    id: 'basic-health-checkup',
    slug: 'basic-health-checkup',
    name: 'Basic Health Checkup',
    description: 'Essential health screening package for routine wellness assessment',
    testsIncluded: ['complete-blood-count', 'blood-sugar-random', 'urine-routine-examination'],
    originalPrice: 1200,
    discountedPrice: 899,
    discount: 25,
    category: 'General Health',
    popular: true,
  },
  {
    id: 'diabetes-care',
    slug: 'diabetes-care-package',
    name: 'Diabetes Care Package',
    description:
      'Comprehensive diabetes screening and monitoring with glucose and renal function assessment',
    testsIncluded: [
      'blood-sugar-fasting',
      'hba1c-glycated-hemoglobin',
      'kidney-function-test',
      'urine-routine-examination',
    ],
    originalPrice: 3500,
    discountedPrice: 2499,
    discount: 29,
    category: 'Disease Specific',
    popular: true,
  },
  {
    id: 'thyroid-panel',
    slug: 'thyroid-panel',
    name: 'Thyroid Panel',
    description: 'Complete thyroid function assessment with T3, T4, and TSH',
    testsIncluded: ['thyroid-profile'],
    originalPrice: 3000,
    discountedPrice: 2199,
    discount: 27,
    category: 'Endocrinology',
  },
  {
    id: 'liver-health',
    slug: 'liver-health-package',
    name: 'Liver Health Package',
    description: 'Liver function assessment with viral hepatitis screening',
    testsIncluded: [
      'liver-function-test',
      'hepatitis-b-hbsag',
      'hepatitis-c-anti-hcv',
    ],
    originalPrice: 4000,
    discountedPrice: 2999,
    discount: 25,
    category: 'Disease Specific',
  },
  {
    id: 'cardiac-risk',
    slug: 'cardiac-risk-panel',
    name: 'Cardiac Risk Panel',
    description: 'Comprehensive cardiac risk assessment with lipids, glucose, troponin, and inflammation markers',
    testsIncluded: [
      'lipid-profile',
      'blood-sugar-fasting',
      'troponin-i-cardiac',
      'crp-c-reactive-protein',
    ],
    originalPrice: 5000,
    discountedPrice: 3599,
    discount: 28,
    category: 'Cardiac Health',
    popular: true,
  },
  {
    id: 'womens-health',
    slug: 'womens-health-package',
    name: "Women's Health Package",
    description: 'Women-specific health screening including thyroid, bone health, anemia, and vitamin status',
    testsIncluded: [
      'complete-blood-count',
      'thyroid-profile',
      'vitamin-d-test',
      'iron-profile',
      'calcium-test',
    ],
    originalPrice: 7000,
    discountedPrice: 4999,
    discount: 29,
    category: 'Specialized',
    popular: true,
  },
  {
    id: 'complete-annual',
    slug: 'complete-annual-health-checkup',
    name: 'Complete Annual Health Checkup',
    description: 'Comprehensive full-body health assessment covering all major organ systems',
    testsIncluded: [
      'complete-blood-count',
      'blood-sugar-fasting',
      'liver-function-test',
      'kidney-function-test',
      'lipid-profile',
      'thyroid-profile',
      'urine-routine-examination',
      'uric-acid-test',
      'vitamin-d-test',
    ],
    originalPrice: 12000,
    discountedPrice: 7999,
    discount: 33,
    category: 'Comprehensive',
    popular: true,
  },
  {
    id: 'fever-panel',
    slug: 'fever-panel',
    name: 'Fever Panel',
    description: 'Diagnostic package for fever investigation with infection and inflammation markers',
    testsIncluded: [
      'complete-blood-count',
      'dengue-ns1-antigen',
      'esr-erythrocyte-sedimentation-rate',
      'crp-c-reactive-protein',
      'blood-sugar-random',
    ],
    originalPrice: 4500,
    discountedPrice: 2999,
    discount: 33,
    category: 'Diagnostic',
  },
];

export const packagesMap = new Map(healthPackages.map((pkg) => [pkg.slug, pkg]));

export function getPackageBySlug(slug: string): HealthPackage | undefined {
  return packagesMap.get(slug);
}

export function getPackagesByCategory(category: string): HealthPackage[] {
  return healthPackages.filter((pkg) => pkg.category === category);
}

export function getPopularPackages(): HealthPackage[] {
  return healthPackages.filter((pkg) => pkg.popular);
}

export function getPackagesByIds(ids: string[]): HealthPackage[] {
  return ids
    .map((id) => healthPackages.find((pkg) => pkg.slug === id))
    .filter((pkg) => pkg !== undefined) as HealthPackage[];
}

export const packageCategories = [
  'General Health',
  'Disease Specific',
  'Endocrinology',
  'Cardiac Health',
  'Specialized',
  'Comprehensive',
  'Diagnostic',
];

export interface Lab {
  id: string;
  name: string;
  shortName: string;
  locations: string;
  rating: number;
  tags: string[];
  isOfficial?: boolean;
}

export interface LabPrice {
  labId: string;
  price: number;
  homeCollection: boolean;
  reportTime: string;
}

export interface LabTest {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  alsoKnownAs: string[];
  category: string;
  sampleType: string;
  homeCollection: boolean;
  reportTime: string;
  fastingRequired: boolean;
  description: string;
  whyPerformed: string[];
  diseases: string[];
  preparation: string[];
  normalRange: {
    component: string;
    male: string;
    female: string;
    shared?: boolean;
  }[];
  symptoms: { icon: string; label: string; bgColor: string }[];
  faqs: { question: string; answer: string }[];
  labPrices: LabPrice[];
  popularTests?: string[];
}

export interface HealthPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  testsIncluded: string[];
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  category: string;
  popular?: boolean;
}

export type TestCategory = {
  id: string;
  name: string;
  icon: string;
  count: number;
};

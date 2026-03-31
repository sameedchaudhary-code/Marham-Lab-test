import { Lab } from './types';

export const labs: Lab[] = [
  {
    id: 'marham-lab',
    name: 'Marham Lab',
    shortName: 'Marham',
    locations: 'Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, Multan',
    rating: 4.9,
    tags: ['Official', 'Recommended', 'PMDC Approved', 'Home Collection', 'Fast Reports'],
    isOfficial: true,
  },
  {
    id: 'chughtai-lab',
    name: 'Chughtai Lab',
    shortName: 'Chughtai',
    locations: 'Nationwide - 100+ branches',
    rating: 4.7,
    tags: ['Nationwide Network', 'Home Collection', '24-Hour Reports'],
  },
  {
    id: 'excel-labs',
    name: 'Excel Labs',
    shortName: 'Excel',
    locations: 'Islamabad, Rawalpindi, Lahore, Karachi',
    rating: 4.6,
    tags: ['Affordable', 'Home Collection', 'Quick Reports'],
  },
  {
    id: 'essa-lab',
    name: "Dr. Essa's Laboratory",
    shortName: "Dr. Essa's",
    locations: 'Islamabad, Rawalpindi, Lahore',
    rating: 4.5,
    tags: ['Specialist Lab', 'Expert Technicians'],
  },
  {
    id: 'idc-lab',
    name: 'IDC (Islamabad Diagnostic Centre)',
    shortName: 'IDC',
    locations: 'Islamabad, Rawalpindi',
    rating: 4.6,
    tags: ['Premium Service', 'Modern Equipment'],
  },
  {
    id: 'shaukat-khanum-lab',
    name: 'Shaukat Khanum Lab',
    shortName: 'Shaukat Khanum',
    locations: 'Lahore, Islamabad',
    rating: 4.8,
    tags: ['Oncology Focus', 'Research Oriented', 'Specialist Testing'],
  },
];

export const labsMap = new Map(labs.map((lab) => [lab.id, lab]));

export function getLabById(id: string): Lab | undefined {
  return labsMap.get(id);
}

export function getLabsByIds(ids: string[]): Lab[] {
  return ids
    .map((id) => labsMap.get(id))
    .filter((lab) => lab !== undefined) as Lab[];
}

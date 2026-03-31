# Shared UI Components

This document outlines all the reusable UI components created for the Marham Lab Test Next.js website.

## Components Overview

### 1. Header.tsx (140 lines)
**Location:** `app/components/Header.tsx`

A sticky navigation bar at the top of the page with:
- Marham logo (M circle + text) that links to home
- Desktop navigation links (Find Doctors, Hospitals, Surgeries, Medicines, Shop, Labs, Health Hub, Forum)
- Labs link highlighted with teal background (#004D71)
- Phone icon button
- Login/Register links
- Responsive hamburger menu for mobile devices
- All links use Next.js Link components
- Sticky positioning with shadow effect

**Key Props:** None (standalone component)

**Colors Used:**
- Navy: #0d2d4e (logo background)
- Teal: #004D71 (active state, register button)
- White: backgrounds
- Gray shades: text and borders

---

### 2. Footer.tsx (69 lines)
**Location:** `app/components/Footer.tsx`

A footer section with:
- Links organized in columns: About, Doctors, Cities, Policies
- Copyright text with current year
- Light blue background (#f1f7f9)
- Rounded top corners
- Responsive grid layout (1 col mobile, 5 cols desktop)
- Hover effects on links

**Key Props:** None (standalone component)

**Colors Used:**
- Background: #f1f7f9
- Text: gray shades
- Links: #004D71 on hover

---

### 3. Breadcrumb.tsx (53 lines)
**Location:** `app/components/Breadcrumb.tsx`

A reusable breadcrumb navigation component with:
- Accepts items array of {label, href?}
- Arrow separators between items (SVG icons)
- Last item is plain text (current page)
- Light gray background
- Border bottom for subtle separation
- Responsive padding

**Key Props:**
```typescript
interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}
```

**Example Usage:**
```tsx
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Diagnostics', href: '/diagnostic' },
    { label: 'Blood Test' }
  ]}
/>
```

---

### 4. WhatsAppButton.tsx (45 lines)
**Location:** `app/components/WhatsAppButton.tsx`

A floating WhatsApp chat button with:
- Fixed position bottom-right corner
- Green circle (#25d366) with WhatsApp icon
- "Chat with us!" bubble that appears on hover
- Click opens WhatsApp Web with preset message
- Smooth animations
- Accessible with aria-label

**Key Props:** None (configurable via phoneNumber in component)

**Colors Used:**
- Green: #25d366 (WhatsApp brand color)

---

### 5. SearchBar.tsx (54 lines)
**Location:** `app/components/SearchBar.tsx`

A search input component with:
- White background with rounded corners
- Search icon button on the right
- Customizable placeholder text
- Shadow effect
- Focus state with teal ring (#004D71)
- Form submission with onSearch callback

**Key Props:**
```typescript
interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}
```

**Example Usage:**
```tsx
<SearchBar
  placeholder="Search lab tests, packages..."
  onSearch={(query) => handleSearch(query)}
/>
```

---

### 6. TestCard.tsx (77 lines)
**Location:** `app/components/TestCard.tsx`

A card component for displaying individual lab tests with:
- Category badge (blue background)
- Home Collection badge (green, if applicable)
- Test name with line clamping
- Sample type information
- Price range display (Rs. formatting)
- Report time
- "Book Now" button linking to test detail page
- Hover effects (border color change, subtle shadow)
- Responsive flex layout

**Key Props:**
```typescript
interface TestCardProps {
  id: string;
  name: string;
  category: string;
  sampleType: string;
  minPrice: number;
  maxPrice: number;
  reportTime: string;
  homeCollection?: boolean;
  slug?: string;
}
```

**Example Usage:**
```tsx
<TestCard
  id="test-1"
  name="Complete Blood Count"
  category="Hematology"
  sampleType="Blood"
  minPrice={350}
  maxPrice={480}
  reportTime="24 hours"
  homeCollection={true}
  slug="complete-blood-count"
/>
```

---

### 7. PackageCard.tsx (112 lines)
**Location:** `app/components/PackageCard.tsx`

A card component for displaying health packages with:
- Package name and description
- Number of tests included
- Original price (strikethrough) and discounted price
- Discount percentage badge (orange background)
- "Most Popular" badge for featured packages (green)
- List of included test names (shows first 4, "+N more")
- "View Package" button linking to package detail page
- Special styling for popular packages
- Hover effects
- Responsive layout

**Key Props:**
```typescript
interface PackageCardProps {
  id: string;
  name: string;
  description: string;
  testCount: number;
  includedTests: string[];
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  isPopular?: boolean;
  slug?: string;
}
```

**Example Usage:**
```tsx
<PackageCard
  id="pkg-1"
  name="Annual Checkup"
  description="Complete health screening"
  testCount={12}
  includedTests={["CBC", "Thyroid", "Lipid Profile", ...]}
  originalPrice={5000}
  discountedPrice={3500}
  discountPercentage={30}
  isPopular={true}
  slug="annual-checkup"
/>
```

---

## Color Scheme Reference

- **Navy (Dark Primary):** #0d2d4e
- **Teal/Primary:** #004D71
- **Emerald (Success):** #059669
- **Amber (Warning):** #f59e0b
- **Background Light:** #f7f9fc
- **Footer Background:** #f1f7f9
- **WhatsApp Green:** #25d366

## Typography

- **Primary Font:** DM Sans (via Geist font variable)
- **Headings:** Lora (via project font configuration)

## Responsive Design

All components are fully responsive and use Tailwind CSS breakpoints:
- Mobile: Default
- Tablet: `sm:` and `md:` prefixes
- Desktop: `lg:` and `xl:` prefixes

## Usage Notes

1. All components are client components (marked with `'use client'` directive)
2. All components use Tailwind CSS for styling
3. Internal navigation uses Next.js Link components
4. Components are TypeScript-ready with proper interfaces
5. Hover states and transitions are included for better UX
6. Components are accessible with proper ARIA labels where needed

## Integration

To use these components in your pages:

```tsx
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import TestCard from '@/app/components/TestCard';
import PackageCard from '@/app/components/PackageCard';
// ... etc
```

All components follow Next.js best practices and are ready for production use.

import React from 'react';
import NavMenu from '@/components/ui/menu-hover-effects';
import { LatestNewsCard, NewsItem } from '@/components/ui/card-11';

// --- MENU HOVER EFFECTS DEMO ---
const DemoOne = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center bg-slate-950">
      <NavMenu />
    </div>
  );
};

export { DemoOne };

// --- LATEST NEWS CARD DEMO ---
const sampleNewsItems: NewsItem[] = [
  {
    id: 1,
    imageUrl: 'https://cdn.21st.dev/assets/mirror/c7/c7cacb62ea907685b1f7813c3dc0244f53caa1e4dc63943975f4300b56cc6138.jpg',
    title: 'Bank Indonesia Maintains Interest Rates at 3.5%',
    date: 'June 10, 2024',
    source: 'CNN Indonesia',
    href: '#',
  },
  {
    id: 2,
    imageUrl: 'https://cdn.21st.dev/assets/mirror/bb/bbbe98c1d61e68e468d3a6dc4610a2633828d75236ae72f2d6c685d67626b9f6.jpg',
    title: 'Global Oil Prices Drop: Impacts on Mining Stocks',
    date: 'June 9, 2024',
    source: 'Kontan',
    href: '#',
  },
  {
    id: 3,
    imageUrl: 'https://cdn.21st.dev/assets/mirror/47/475bbba31695e229e159e5dd12c54c74960f5db4f19b63ad54c41bdc44ce8158.jpg',
    title: 'IDX Rises 2% After First Quarter Earnings Reports',
    date: 'June 8, 2024',
    source: 'CNBC Indonesia',
    href: '#',
  },
];

const LatestNewsCardDemo = () => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <LatestNewsCard
        title="Latest News"
        viewAllText="View all"
        viewAllHref="#"
        newsItems={sampleNewsItems}
      />
    </div>
  );
};

export default LatestNewsCardDemo;


import { TestimonialsSplit } from './split-testimonial';

export const TestimonialsSplitDemo = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-8 w-full">
      <TestimonialsSplit />
    </main>
  );
};

// --- CATEGORY LIST DEMO ---
import { CategoryList, Category } from '@/components/ui/category-list';
import { LayoutGrid, Bot, Code, Palette, ArrowRight } from 'lucide-react';

const sampleCategories: Category[] = [
  {
    id: 1,
    title: 'Featured Project',
    subtitle: 'Dive deep into our main showcase.',
    onClick: () => alert('Navigating to Featured Project...'),
    icon: <ArrowRight className="w-8 h-8" />,
    featured: true,
  },
  {
    id: 2,
    title: 'AI & Automation',
    subtitle: 'Explore intelligent systems and workflows.',
    onClick: () => alert('Navigating to AI...'),
    icon: <Bot className="w-8 h-8" />,
  },
  {
    id: 3,
    title: 'UI/UX Design',
    subtitle: 'Discover user-centric design patterns.',
    onClick: () => alert('Navigating to Design...'),
    icon: <Palette className="w-8 h-8" />,
  },
  {
    id: 4,
    title: 'Development Kits',
    subtitle: 'Get started with our pre-built components.',
    onClick: () => alert('Navigating to Dev Kits...'),
    icon: <Code className="w-8 h-8" />,
  },
];

export const CategoryListDemo = () => {
  return (
    <div className="w-full min-h-screen bg-background">
      <CategoryList
        title="Explore Our"
        subtitle="Core Features"
        categories={sampleCategories}
        headerIcon={<LayoutGrid className="w-8 h-8" />}
      />
    </div>
  );
};

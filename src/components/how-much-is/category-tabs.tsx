'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { analogyCategories, type AnalogyCategory } from '@/lib/types';

interface CategoryTabsProps {
  selectedCategory: AnalogyCategory;
  onSelectCategory: (category: AnalogyCategory) => void;
}

export default function CategoryTabs({ selectedCategory, onSelectCategory }: CategoryTabsProps) {
  return (
    <Tabs value={selectedCategory} onValueChange={(value) => onSelectCategory(value as AnalogyCategory)}>
      <TabsList className="grid w-full grid-cols-4 sm:grid-cols-7">
        {analogyCategories.map((category) => (
          <TabsTrigger key={category} value={category}>
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

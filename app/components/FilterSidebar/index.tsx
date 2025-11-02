
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';

interface Props {
  selectedCategories: string[];
  onCategoryChange: (category: string) => void;
}

const FilterSidebar: React.FC<Props> = ({ selectedCategories, onCategoryChange }) => {
  const categories = ["electronics", "jewelery", "men's clothing", "women's clothing"];

  return (
    <aside className="w-72 p-6 bg-card rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Filters</h2>
      <div>
        <h3 className="text-lg font-semibold mb-4 text-foreground">Category</h3>
        <ul className="space-y-3">
          {categories.map((category) => (
            <li key={category} className="flex items-center space-x-3">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => onCategoryChange(category)}
              />
              <label htmlFor={category} className="text-base text-muted-foreground font-medium capitalize">
                {category}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default FilterSidebar;

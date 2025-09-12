import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";

interface FilterState {
  priceRange: [number, number];
  categories: string[];
  sizes: string[];
  colors: string[];
}

interface ProductFiltersProps {
  onFiltersChange: (filters: FilterState) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

export default function ProductFilters({ onFiltersChange, isMobile = false, onClose }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 200],
    categories: [],
    sizes: [],
    colors: []
  });

  const [openSections, setOpenSections] = useState({
    price: true,
    category: true,
    size: true,
    color: true
  });

  const categories = ['Clothing', 'Accessories', 'Electronics', 'Home & Living'];
  const sizes = ['XS', 'SM', 'MD', 'LG', 'XL', '2XL', '3XL'];
  const colors = ['Black', 'White', 'Gray', 'Navy', 'Brown', 'Red', 'Blue', 'Green'];

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const toggleArrayFilter = (filterType: 'categories' | 'sizes' | 'colors', value: string) => {
    const currentArray = filters[filterType];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFilters({ [filterType]: newArray });
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      priceRange: [0, 200] as [number, number],
      categories: [],
      sizes: [],
      colors: []
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    return filters.categories.length + filters.sizes.length + filters.colors.length +
           (filters.priceRange[0] > 0 || filters.priceRange[1] < 200 ? 1 : 0);
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className={`bg-background ${isMobile ? 'h-full overflow-y-auto' : ''}`} data-testid="filters-container">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-foreground" data-testid="text-filters-title">Filters</h2>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" data-testid="badge-filter-count">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters} data-testid="button-clear-filters">
              Clear All
            </Button>
          )}
          {isMobile && onClose && (
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-filters">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Price Range */}
        <Collapsible open={openSections.price} onOpenChange={() => toggleSection('price')}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto" data-testid="button-toggle-price">
              <span className="font-medium">Price</span>
              {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="space-y-4">
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
                max={200}
                min={0}
                step={5}
                className="w-full"
                data-testid="slider-price-range"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span data-testid="text-price-min">${filters.priceRange[0]}</span>
                <span data-testid="text-price-max">${filters.priceRange[1]}</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Categories */}
        <Collapsible open={openSections.category} onOpenChange={() => toggleSection('category')}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto" data-testid="button-toggle-category">
              <span className="font-medium">Category</span>
              {openSections.category ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={filters.categories.includes(category)}
                    onCheckedChange={() => toggleArrayFilter('categories', category)}
                    data-testid={`checkbox-category-${category.toLowerCase()}`}
                  />
                  <label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Sizes */}
        <Collapsible open={openSections.size} onOpenChange={() => toggleSection('size')}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto" data-testid="button-toggle-size">
              <span className="font-medium">Size</span>
              {openSections.size ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={filters.sizes.includes(size) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleArrayFilter('sizes', size)}
                  className="h-8"
                  data-testid={`button-size-${size.toLowerCase()}`}
                >
                  {size}
                </Button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Colors */}
        <Collapsible open={openSections.color} onOpenChange={() => toggleSection('color')}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0 h-auto" data-testid="button-toggle-color">
              <span className="font-medium">Color</span>
              {openSections.color ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="space-y-3">
              {colors.map((color) => (
                <div key={color} className="flex items-center space-x-2">
                  <Checkbox
                    id={`color-${color}`}
                    checked={filters.colors.includes(color)}
                    onCheckedChange={() => toggleArrayFilter('colors', color)}
                    data-testid={`checkbox-color-${color.toLowerCase()}`}
                  />
                  <label htmlFor={`color-${color}`} className="text-sm cursor-pointer flex items-center gap-2">
                    <div 
                      className={`w-4 h-4 rounded-full border border-border ${
                        color === 'Black' ? 'bg-black' :
                        color === 'White' ? 'bg-white' :
                        color === 'Gray' ? 'bg-gray-500' :
                        color === 'Navy' ? 'bg-blue-900' :
                        color === 'Brown' ? 'bg-amber-800' :
                        color === 'Red' ? 'bg-red-500' :
                        color === 'Blue' ? 'bg-blue-500' :
                        color === 'Green' ? 'bg-green-500' : 'bg-muted'
                      }`}
                    />
                    {color}
                  </label>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFilterStore } from '@/store';
import { getAllBrands, getAllColors, getAllSizes, getPriceRange } from '@/data/products';

interface FilterSidebarProps {
  className?: string;
}

export function FilterSidebar({ className }: FilterSidebarProps) {
  const { filters, updateFilters, clearFilters } = useFilterStore();
  const [priceMin, setPriceMin] = useState(filters.priceRange[0]);
  const [priceMax, setPriceMax] = useState(filters.priceRange[1]);

  const allBrands = getAllBrands();
  const allColors = getAllColors();
  const allSizes = getAllSizes();
  const [minPrice, maxPrice] = getPriceRange();

  const toggleColorFilter = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    updateFilters({ colors: newColors });
  };

  const toggleSizeFilter = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    updateFilters({ sizes: newSizes });
  };

  const toggleBrandFilter = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    updateFilters({ brands: newBrands });
  };

  const updatePriceRange = () => {
    updateFilters({ priceRange: [priceMin, priceMax] });
  };

  const hasActiveFilters = 
    filters.colors.length > 0 ||
    filters.sizes.length > 0 ||
    filters.brands.length > 0 ||
    filters.priceRange[0] !== minPrice ||
    filters.priceRange[1] !== maxPrice;

  const getColorStyle = (color: string) => {
    const colorMap: Record<string, string> = {
      'natural': '#F5F5DC',
      'multi-color': 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)',
      'black': '#000000',
      'white': '#FFFFFF',
      'gray': '#808080',
      'grey': '#808080',
      'blue': '#0000FF',
      'red': '#FF0000',
      'green': '#008000',
      'purple': '#800080',
      'pink': '#FFC0CB',
      'yellow': '#FFFF00',
      'orange': '#FFA500',
      'teal': '#008080',
      'navy': '#000080',
      'brown': '#A0522D',
      'clear': 'transparent'
    };

    return colorMap[color.toLowerCase()] || color.toLowerCase();
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs"
            >
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Price Range</Label>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="price-min" className="text-xs text-gray-600">Min</Label>
              <Input
                id="price-min"
                type="number"
                value={priceMin}
                onChange={(e) => setPriceMin(Number(e.target.value))}
                onBlur={updatePriceRange}
                min={minPrice}
                max={maxPrice}
                className="text-xs"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="price-max" className="text-xs text-gray-600">Max</Label>
              <Input
                id="price-max"
                type="number"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                onBlur={updatePriceRange}
                min={minPrice}
                max={maxPrice}
                className="text-xs"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Colors */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Colors</Label>
          <div className="grid grid-cols-3 gap-2">
            {allColors.map((color) => (
              <Button
                key={color}
                variant={filters.colors.includes(color) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleColorFilter(color)}
                className="justify-start gap-2 text-xs h-8"
              >
                <div
                  className="w-3 h-3 rounded-full border border-gray-300 flex-shrink-0"
                  style={{
                    background: getColorStyle(color),
                    border: color.toLowerCase() === 'white' ? '1px solid #ccc' : 'none'
                  }}
                />
                <span className="truncate">{color}</span>
              </Button>
            ))}
          </div>
          {filters.colors.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {filters.colors.map((color) => (
                <Badge key={color} variant="secondary" className="text-xs">
                  {color}
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => toggleColorFilter(color)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* Sizes */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Sizes</Label>
          <div className="grid grid-cols-3 gap-2">
            {allSizes.map((size) => (
              <Button
                key={size}
                variant={filters.sizes.includes(size) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSizeFilter(size)}
                className="text-xs h-8"
              >
                {size}
              </Button>
            ))}
          </div>
          {filters.sizes.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {filters.sizes.map((size) => (
                <Badge key={size} variant="secondary" className="text-xs">
                  {size}
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => toggleSizeFilter(size)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Separator />

        {/* Brands */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Brands</Label>
          <div className="space-y-2">
            {allBrands.map((brand) => (
              <Button
                key={brand}
                variant={filters.brands.includes(brand) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleBrandFilter(brand)}
                className="w-full justify-start text-xs h-8"
              >
                {brand}
              </Button>
            ))}
          </div>
          {filters.brands.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {filters.brands.map((brand) => (
                <Badge key={brand} variant="secondary" className="text-xs">
                  {brand}
                  <X
                    className="h-3 w-3 ml-1 cursor-pointer"
                    onClick={() => toggleBrandFilter(brand)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Filter, SortAsc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ProductCard } from '@/components/product/ProductCard';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { getProductsByCategory } from '@/data/products';
import { useFilterStore } from '@/store';

export default function ProductListingPage() {
  const params = useParams();
  const category = params.category as 'yoga' | 'running' | 'gym';
  const { filters, sortBy, updateSort } = useFilterStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const allProducts = getProductsByCategory(category);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = allProducts.filter((product) => {
      // Color filter
      if (filters.colors.length > 0) {
        if (!filters.colors.some(color => product.colors.includes(color))) {
          return false;
        }
      }

      // Size filter
      if (filters.sizes.length > 0) {
        if (!filters.sizes.some(size => product.sizes.includes(size))) {
          return false;
        }
      }

      // Brand filter
      if (filters.brands.length > 0) {
        if (!filters.brands.includes(product.brand)) {
          return false;
        }
      }

      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Stock filter
      if (filters.inStock !== undefined && product.inStock !== filters.inStock) {
        return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
        default:
          return 0; // Keep original order for newest
      }
    });

    return filtered;
  }, [allProducts, filters, sortBy]);

  const getCategoryTitle = (cat: string) => {
    switch (cat) {
      case 'yoga':
        return 'Yoga';
      case 'running':
        return 'Running';
      case 'gym':
        return 'Gym';
      default:
        return 'Products';
    }
  };

  const getCategoryDescription = (cat: string) => {
    switch (cat) {
      case 'yoga':
        return 'Discover premium yoga equipment and accessories for your practice';
      case 'running':
        return 'Find the best running gear for every distance and terrain';
      case 'gym':
        return 'Build strength with our selection of gym equipment and accessories';
      default:
        return 'Explore our fitness products';
    }
  };

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name', label: 'Name: A to Z' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                {getCategoryTitle(category)}
              </h1>
              <p className="text-lg text-gray-600">
                {getCategoryDescription(category)}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                {filteredAndSortedProducts.length} products
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Controls */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterSidebar />
                  </div>
                </SheetContent>
              </Sheet>

              <Select value={sortBy} onValueChange={updateSort}>
                <SelectTrigger className="w-48">
                  <SortAsc className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Desktop Sort */}
            <div className="hidden lg:flex items-center justify-between mb-8">
              <h2 className="text-xl font-semibold text-gray-900">
                All {getCategoryTitle(category)} Products
              </h2>
              <Select value={sortBy} onValueChange={updateSort}>
                <SelectTrigger className="w-48">
                  <SortAsc className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search criteria
                </p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Voice Commands Help */}
      <section className="bg-white py-12 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Voice Commands for {getCategoryTitle(category)}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {[
              "&ldquo;Filter by red color&rdquo;",
              "&ldquo;Show size large&rdquo;",
              "&ldquo;Sort by price low to high&rdquo;",
              "&ldquo;Add to cart&rdquo;",
              "&ldquo;Show product details&rdquo;",
              "&ldquo;Go to cart&rdquo;"
            ].map((command, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <span className="text-blue-600 font-medium">{command}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
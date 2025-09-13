import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { type ProductWithInventory, type FilterState } from "@shared/schema";

interface ProductsResponse {
  products: ProductWithInventory[];
  total: number;
  page: number;
  totalPages: number;
}

export default function HomePage() {
  const [location] = useLocation();
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    categories: [],
    brands: [],
    departments: [],
    sortBy: 'relevance',
    searchQuery: ''
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Handle URL search params on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const searchFromUrl = urlParams.get('search');
    if (searchFromUrl) {
      setFilters(prev => ({ ...prev, searchQuery: searchFromUrl }));
    }
  }, [location]);

  const { data: productsData, isLoading, error } = useQuery<ProductsResponse>({
    queryKey: ['/api/products', filters, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('page', currentPage.toString());
      params.set('limit', '20');
      
      if (filters.priceRange[0] > 0) params.set('priceMin', filters.priceRange[0].toString());
      if (filters.priceRange[1] < 1000) params.set('priceMax', filters.priceRange[1].toString());
      if (filters.categories.length > 0) params.set('category', filters.categories[0]);
      if (filters.brands.length > 0) params.set('brand', filters.brands[0]);
      if (filters.departments.length > 0) params.set('department', filters.departments[0]);
      if (filters.searchQuery) params.set('search', filters.searchQuery);
      if (filters.sortBy !== 'relevance') params.set('sortBy', filters.sortBy);
      
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
    enabled: true
  });

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilters(prev => ({ ...prev, searchQuery }));
    setCurrentPage(1); // Reset to first page when search changes
  };

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header 
          searchQuery={filters.searchQuery}
          onSearchChange={handleSearchChange}
        />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Unable to load products</h2>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header 
        searchQuery={filters.searchQuery}
        onSearchChange={handleSearchChange}
      />
      <main className="flex-1">
        <ProductGrid 
          products={productsData?.products || []}
          total={productsData?.total || 0}
          currentPage={currentPage}
          totalPages={productsData?.totalPages || 1}
          category="All Products"
          isLoading={isLoading}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onPageChange={handlePageChange}
        />
      </main>
      <Footer />
    </div>
  );
}
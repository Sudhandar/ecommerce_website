import { Filter, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import { type ProductWithInventory, type FilterState } from "@shared/schema";

interface ProductGridProps {
  products: ProductWithInventory[];
  total: number;
  currentPage: number;
  totalPages: number;
  category?: string;
  isLoading?: boolean;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onPageChange: (page: number) => void;
}

export default function ProductGrid({ 
  products, 
  total, 
  currentPage, 
  totalPages, 
  category = "All Products", 
  isLoading = false,
  filters,
  onFiltersChange,
  onPageChange
}: ProductGridProps) {

  const handleSortChange = (value: string) => {
    onFiltersChange({
      ...filters,
      sortBy: value
    });
  };

  const handleFiltersChange = (newFilters: Partial<FilterState>) => {
    onFiltersChange({
      ...filters,
      ...newFilters
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6" data-testid="breadcrumb">
        <span>Home</span>
        <span className="mx-2">|</span>
        <span className="text-foreground">{category}</span>
      </nav>

      {/* Category Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-category-title">
            {category}
          </h1>
          <p className="text-muted-foreground" data-testid="text-product-count">
            <strong>{total}</strong> Products found
          </p>
        </div>

        {/* Sort and Filter Controls */}
        <div className="flex items-center gap-4">
          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground">Sort By</span>
            <Select value={filters.sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-48" data-testid="select-sort">
                <SelectValue />
                <ChevronDown className="h-4 w-4" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance (Default)</SelectItem>
                <SelectItem value="name-az">A to Z</SelectItem>
                <SelectItem value="name-za">Z to A</SelectItem>
                <SelectItem value="price-low">Price Low to High</SelectItem>
                <SelectItem value="price-high">Price High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filter Button */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden" data-testid="button-mobile-filter">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:w-80 p-0">
              <ProductFilters onFiltersChange={handleFiltersChange} isMobile={true} />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-4">
            <ProductFilters onFiltersChange={handleFiltersChange} />
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="product-grid-loading">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="product-grid">
                {products.map((product: ProductWithInventory) => (
                  <ProductCard
                    key={product.id}
                    id={product.id.toString()}
                    name={product.name || ''}
                    price={parseFloat(product.retailPrice || '0')}
                    originalPrice={product.isSale ? parseFloat(product.cost || '0') : undefined}
                    image={product.images?.[0] || ''}
                    category={product.category || ''}
                    isNew={product.isNew}
                    isSale={product.isSale}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-8 pt-8 border-t">
                  <p className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onPageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      data-testid="button-prev-page"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onPageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      data-testid="button-next-page"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Empty State */}
              {products.length === 0 && !isLoading && (
                <div className="text-center py-12" data-testid="empty-state">
                  <h3 className="text-lg font-medium text-foreground mb-2">No products found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
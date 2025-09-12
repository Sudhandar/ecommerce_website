import ProductFilters from '../ProductFilters'

export default function ProductFiltersExample() {
  return (
    <div className="w-80 h-96 border border-border rounded-md">
      <ProductFilters
        onFiltersChange={(filters) => console.log('Filters changed:', filters)}
      />
    </div>
  )
}
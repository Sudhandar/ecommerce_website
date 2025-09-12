import { type ProductWithInventory, type FilterState } from '@shared/schema';

export class MockDataService {
  private products: ProductWithInventory[] = [
    {
      id: 1,
      cost: '29.99',
      category: 'Jeans',
      name: 'Premium Denim Jeans',
      brand: 'Calvin Klein',
      retailPrice: '89.99',
      department: 'Women',
      sku: 'CK-DENIM-001',
      distributionCenterId: 1,
      availableQuantity: 15,
      isNew: true,
      isSale: true,
      images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop']
    },
    {
      id: 2,
      cost: '12.50',
      category: 'Tops & Tees',
      name: 'Organic Cotton T-Shirt',
      brand: 'Allegra K',
      retailPrice: '24.99',
      department: 'Women',
      sku: 'AK-TEE-002',
      distributionCenterId: 1,
      availableQuantity: 32,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop']
    },
    {
      id: 3,
      cost: '45.00',
      category: 'Sweaters',
      name: 'Cashmere Blend Sweater',
      brand: 'Calvin Klein',
      retailPrice: '129.99',
      department: 'Women',
      sku: 'CK-SWEATER-003',
      distributionCenterId: 2,
      availableQuantity: 8,
      isNew: false,
      isSale: true,
      images: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=300&fit=crop']
    },
    {
      id: 4,
      cost: '35.99',
      category: 'Active',
      name: 'Athletic Performance Leggings',
      brand: 'Allegra K',
      retailPrice: '59.99',
      department: 'Women',
      sku: 'AK-ACTIVE-004',
      distributionCenterId: 1,
      availableQuantity: 22,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1506629905607-bb5e9ed25ebd?w=400&h=300&fit=crop']
    },
    {
      id: 5,
      cost: '89.99',
      category: 'Blazers & Jackets',
      name: 'Professional Blazer',
      brand: 'Calvin Klein',
      retailPrice: '199.99',
      department: 'Women',
      sku: 'CK-BLAZER-005',
      distributionCenterId: 2,
      availableQuantity: 5,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop']
    },
    {
      id: 6,
      cost: '19.99',
      category: 'Sleep & Lounge',
      name: 'Comfortable Pajama Set',
      brand: 'Allegra K',
      retailPrice: '39.99',
      department: 'Women',
      sku: 'AK-PJ-006',
      distributionCenterId: 1,
      availableQuantity: 18,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1583336663277-620dc2eb5a93?w=400&h=300&fit=crop']
    },
    {
      id: 7,
      cost: '65.00',
      category: 'Pants',
      name: 'Wide Leg Trousers',
      brand: 'Calvin Klein',
      retailPrice: '149.99',
      department: 'Women',
      sku: 'CK-PANTS-007',
      distributionCenterId: 2,
      availableQuantity: 12,
      isNew: false,
      isSale: true,
      images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=300&fit=crop']
    },
    {
      id: 8,
      cost: '25.50',
      category: 'Tops & Tees',
      name: 'Vintage Band T-Shirt',
      brand: 'Allegra K',
      retailPrice: '34.99',
      department: 'Women',
      sku: 'AK-VINTAGE-008',
      distributionCenterId: 1,
      availableQuantity: 28,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=300&fit=crop']
    },
    {
      id: 9,
      cost: '75.00',
      category: 'Dresses',
      name: 'Evening Cocktail Dress',
      brand: 'Calvin Klein',
      retailPrice: '249.99',
      department: 'Women',
      sku: 'CK-DRESS-009',
      distributionCenterId: 2,
      availableQuantity: 4,
      isNew: true,
      isSale: true,
      images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=300&fit=crop']
    },
    {
      id: 10,
      cost: '42.99',
      category: 'Skirts',
      name: 'Pleated Mini Skirt',
      brand: 'Allegra K',
      retailPrice: '69.99',
      department: 'Women',
      sku: 'AK-SKIRT-010',
      distributionCenterId: 1,
      availableQuantity: 16,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1583743089695-4b816a340f82?w=400&h=300&fit=crop']
    },
    {
      id: 11,
      cost: '15.99',
      category: 'Underwear',
      name: 'Cotton Comfort Briefs',
      brand: 'Calvin Klein',
      retailPrice: '29.99',
      department: 'Women',
      sku: 'CK-UNDER-011',
      distributionCenterId: 1,
      availableQuantity: 45,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1571513722275-4b19c70c1dca?w=400&h=300&fit=crop']
    },
    {
      id: 12,
      cost: '99.99',
      category: 'Outerwear & Coats',
      name: 'Winter Puffer Jacket',
      brand: 'Allegra K',
      retailPrice: '179.99',
      department: 'Women',
      sku: 'AK-COAT-012',
      distributionCenterId: 2,
      availableQuantity: 7,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=300&fit=crop']
    },
    {
      id: 13,
      cost: '8.99',
      category: 'Socks & Hosiery',
      name: 'Knee-High Boot Socks',
      brand: 'Calvin Klein',
      retailPrice: '19.99',
      department: 'Women',
      sku: 'CK-SOCKS-013',
      distributionCenterId: 1,
      availableQuantity: 60,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=300&fit=crop']
    },
    {
      id: 14,
      cost: '120.00',
      category: 'Suits & Sport Coats',
      name: 'Two-Piece Business Suit',
      brand: 'Calvin Klein',
      retailPrice: '399.99',
      department: 'Women',
      sku: 'CK-SUIT-014',
      distributionCenterId: 2,
      availableQuantity: 3,
      isNew: false,
      isSale: true,
      images: ['https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop']
    },
    {
      id: 15,
      cost: '28.50',
      category: 'Fashion Hoodies & Sweatshirts',
      name: 'Oversized Hoodie',
      brand: 'Allegra K',
      retailPrice: '49.99',
      department: 'Women',
      sku: 'AK-HOODIE-015',
      distributionCenterId: 1,
      availableQuantity: 20,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop']
    },
    {
      id: 16,
      cost: '55.00',
      category: 'Shorts',
      name: 'High-Waisted Denim Shorts',
      brand: 'Calvin Klein',
      retailPrice: '79.99',
      department: 'Women',
      sku: 'CK-SHORTS-016',
      distributionCenterId: 1,
      availableQuantity: 14,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop']
    },
    {
      id: 17,
      cost: '33.99',
      category: 'Swim',
      name: 'One-Piece Swimsuit',
      brand: 'Allegra K',
      retailPrice: '59.99',
      department: 'Women',
      sku: 'AK-SWIM-017',
      distributionCenterId: 1,
      availableQuantity: 11,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop']
    },
    {
      id: 18,
      cost: '22.50',
      category: 'Intimates',
      name: 'Lace Bralette Set',
      brand: 'Calvin Klein',
      retailPrice: '45.99',
      department: 'Women',
      sku: 'CK-INTIM-018',
      distributionCenterId: 2,
      availableQuantity: 25,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1583742395071-9b5b1b5c4e5b?w=400&h=300&fit=crop']
    },
    {
      id: 19,
      cost: '67.00',
      category: 'Maternity',
      name: 'Maternity Wrap Dress',
      brand: 'Allegra K',
      retailPrice: '99.99',
      department: 'Women',
      sku: 'AK-MAT-019',
      distributionCenterId: 1,
      availableQuantity: 6,
      isNew: true,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1583195763132-d15abfc4c51c?w=400&h=300&fit=crop']
    },
    {
      id: 20,
      cost: '18.99',
      category: 'Plus',
      name: 'Plus Size Tunic Top',
      brand: 'Calvin Klein',
      retailPrice: '39.99',
      department: 'Women',
      sku: 'CK-PLUS-020',
      distributionCenterId: 1,
      availableQuantity: 19,
      isNew: false,
      isSale: false,
      images: ['https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?w=400&h=300&fit=crop']
    }
  ];

  async getProducts(filters: FilterState = {
    priceRange: [0, 1000],
    categories: [],
    brands: [],
    departments: [],
    sortBy: 'relevance',
    searchQuery: ''
  }, limit: number = 20, offset: number = 0): Promise<{ products: ProductWithInventory[], total: number }> {
    
    console.log('Using mock data service for products');
    
    let filteredProducts = [...this.products];

    // Apply filters
    if (filters.priceRange && filters.priceRange[0] > 0) {
      filteredProducts = filteredProducts.filter(p => parseFloat(p.retailPrice) >= filters.priceRange[0]);
    }
    
    if (filters.priceRange && filters.priceRange[1] < 1000) {
      filteredProducts = filteredProducts.filter(p => parseFloat(p.retailPrice) <= filters.priceRange[1]);
    }

    if (filters.categories && filters.categories.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.categories.includes(p.category));
    }

    if (filters.brands && filters.brands.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.brands.includes(p.brand));
    }

    if (filters.departments && filters.departments.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.departments.includes(p.department));
    }

    if (filters.searchQuery && filters.searchQuery.trim()) {
      const searchTerm = filters.searchQuery.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        filteredProducts.sort((a, b) => parseFloat(a.retailPrice) - parseFloat(b.retailPrice));
        break;
      case 'price-high':
        filteredProducts.sort((a, b) => parseFloat(b.retailPrice) - parseFloat(a.retailPrice));
        break;
      case 'name-az':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-za':
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // relevance - keep original order
        break;
    }

    const total = filteredProducts.length;
    const paginatedProducts = filteredProducts.slice(offset, offset + limit);

    return { products: paginatedProducts, total };
  }

  async getCategories(): Promise<string[]> {
    const categories = [...new Set(this.products.map(p => p.category))].sort();
    return categories;
  }

  async getBrands(): Promise<string[]> {
    const brands = [...new Set(this.products.map(p => p.brand))].sort();
    return brands;
  }

  async getDepartments(): Promise<string[]> {
    const departments = [...new Set(this.products.map(p => p.department))].sort();
    return departments;
  }

  async getProductById(id: number): Promise<ProductWithInventory | null> {
    return this.products.find(p => p.id === id) || null;
  }
}

export const mockDataService = new MockDataService();
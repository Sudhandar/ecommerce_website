import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import { type ProductWithInventory, type FilterState } from '@shared/schema';

interface CSVProduct {
  id: string;
  cost: string;
  category: string;
  name: string;
  brand: string;
  retail_price: string;
  department: string;
  sku: string;
  distribution_center_id: string;
}

interface CSVEvent {
  id: string;
  user_id: string;
  sequence_number: string;
  session_id: string;
  created_at: string;
  ip_address: string;
  city: string;
  state: string;
  postal_code: string;
  browser: string;
  traffic_source: string;
  uri: string;
  event_type: string;
}

export class CSVDataService {
  private products: ProductWithInventory[] = [];
  private events: CSVEvent[] = [];
  private isLoaded = false;

  private loadData() {
    if (this.isLoaded) return;

    try {
      console.log('Loading CSV data from attached assets...');
      
      // Load products
      const productsCSV = readFileSync('attached_assets/products_1757716986716.csv', 'utf-8');
      const productRows = parse(productsCSV, { columns: true, skip_empty_lines: true }) as CSVProduct[];
      
      // Load events
      const eventsCSV = readFileSync('attached_assets/events_1757716986716.csv', 'utf-8');
      const eventRows = parse(eventsCSV, { columns: true, skip_empty_lines: true }) as CSVEvent[];
      
      console.log(`Loaded ${productRows.length} products and ${eventRows.length} events from CSV`);

      // Transform products to Vertex AI Search for Commerce format
      this.products = productRows.slice(0, 500).map((row, index) => {
        const availableQty = Math.floor(Math.random() * 50) + 1;
        return {
          id: parseInt(row.id),
          cost: row.cost || '0',
          category: row.category || 'Unknown',
          name: row.name || `Product ${row.id}`,
          title: row.name || `Product ${row.id}`, // Required by Vertex AI Search for Commerce
          brand: row.brand || 'Unknown Brand',
          retailPrice: row.retail_price || '0',
          department: row.department || 'General',
          sku: row.sku || `SKU-${row.id}`,
          distributionCenterId: parseInt(row.distribution_center_id) || 1,
          availableQuantity: availableQty,
          availability: availableQty > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK' as 'IN_STOCK' | 'OUT_OF_STOCK',
          isNew: Math.random() > 0.8, // 20% are new
          isSale: parseFloat(row.cost || '0') < parseFloat(row.retail_price || '0') * 0.8,
          images: [this.getProductImage(row.category, row.name)]
        };
      });

      this.events = eventRows.slice(0, 10000); // Take first 10K events for performance
      this.isLoaded = true;
      
      console.log(`Processed ${this.products.length} products and ${this.events.length} events`);
    } catch (error) {
      console.error('Error loading CSV data:', error);
      // Fallback to empty arrays if CSV loading fails
      this.products = [];
      this.events = [];
      this.isLoaded = true;
    }
  }

  private getProductImage(category: string, productName: string): string {
    // Generate product images based on category and name
    const imageMap: { [key: string]: string[] } = {
      'Accessories': [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop'
      ],
      'Swim': [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=300&fit=crop'
      ],
      'Active': [
        'https://images.unsplash.com/photo-1506629905607-bb5e9ed25ebd?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
      ],
      'Dresses': [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1583743089695-4b816a340f82?w=400&h=300&fit=crop'
      ],
      'Pants & Capris': [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop'
      ],
      'Skirts': [
        'https://images.unsplash.com/photo-1583743089695-4b816a340f82?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=300&fit=crop'
      ],
      'Suits': [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop'
      ],
      'Socks & Hosiery': [
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1571513722275-4b19c70c1dca?w=400&h=300&fit=crop'
      ],
      'Fashion Hoodies & Sweatshirts': [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1566479179817-2edda5d4c2b2?w=400&h=300&fit=crop'
      ],
      'Blazers & Jackets': [
        'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop'
      ]
    };

    const categoryImages = imageMap[category] || [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop'
    ];

    // Use a simple hash to get consistent images for the same product
    const hash = productName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);

    return categoryImages[Math.abs(hash) % categoryImages.length];
  }

  async getProducts(filters: FilterState = {
    priceRange: [0, 1000],
    categories: [],
    brands: [],
    departments: [],
    sortBy: 'relevance',
    searchQuery: ''
  }, limit: number = 20, offset: number = 0): Promise<{ products: ProductWithInventory[], total: number }> {
    
    this.loadData();
    console.log('Using real BigQuery CSV data for products');
    
    let filteredProducts = [...this.products];

    // Apply filters
    if (filters.priceRange && filters.priceRange[0] > 0) {
      filteredProducts = filteredProducts.filter(p => parseFloat(p.retailPrice || '0') >= filters.priceRange![0]);
    }
    
    if (filters.priceRange && filters.priceRange[1] < 1000) {
      filteredProducts = filteredProducts.filter(p => parseFloat(p.retailPrice || '0') <= filters.priceRange![1]);
    }

    if (filters.categories && filters.categories.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.categories!.includes(p.category || ''));
    }

    if (filters.brands && filters.brands.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.brands!.includes(p.brand || ''));
    }

    if (filters.departments && filters.departments.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.departments!.includes(p.department || ''));
    }

    if (filters.searchQuery && filters.searchQuery.trim()) {
      const searchTerm = filters.searchQuery.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        (p.name || '').toLowerCase().includes(searchTerm) ||
        (p.brand || '').toLowerCase().includes(searchTerm) ||
        (p.category || '').toLowerCase().includes(searchTerm)
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        filteredProducts.sort((a, b) => parseFloat(a.retailPrice || '0') - parseFloat(b.retailPrice || '0'));
        break;
      case 'price-high':
        filteredProducts.sort((a, b) => parseFloat(b.retailPrice || '0') - parseFloat(a.retailPrice || '0'));
        break;
      case 'name-az':
        filteredProducts.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        break;
      case 'name-za':
        filteredProducts.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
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
    this.loadData();
    const categories = Array.from(new Set(this.products.map(p => p.category).filter((cat): cat is string => Boolean(cat)))).sort();
    return categories;
  }

  async getBrands(): Promise<string[]> {
    this.loadData();
    const brands = Array.from(new Set(this.products.map(p => p.brand).filter((brand): brand is string => Boolean(brand)))).sort();
    return brands;
  }

  async getDepartments(): Promise<string[]> {
    this.loadData();
    const departments = Array.from(new Set(this.products.map(p => p.department).filter((dept): dept is string => Boolean(dept)))).sort();
    return departments;
  }

  async getProductById(id: number): Promise<ProductWithInventory | null> {
    this.loadData();
    return this.products.find(p => p.id === id) || null;
  }

  // Export products in Vertex AI Search for Commerce JSON format
  async exportVertexAIFormat(): Promise<string[]> {
    this.loadData();
    return this.products.map(product => {
      const retailPrice = parseFloat(product.retailPrice || '0');
      const categoryHierarchy = product.department && product.department !== product.category ? 
        `${product.department} > ${product.category}` : product.category;
      
      return JSON.stringify({
        id: product.id.toString(),
        title: product.title || product.name,
        brands: [product.brand], // Array of brands as required by Vertex AI
        categories: [categoryHierarchy], // Hierarchical category structure
        priceInfo: {
          currencyCode: 'USD',
          price: retailPrice,
          originalPrice: retailPrice
        },
        availability: product.availability,
        attributes: {
          department: {
            text: [product.department]
          },
          sku: {
            text: [product.sku]
          }
        },
        images: product.images.map(url => ({ uri: url }))
      });
    });
  }

  // Methods for Vertex AI Search integration
  async getUserEvents(): Promise<CSVEvent[]> {
    this.loadData();
    return this.events;
  }

  async getEventsByType(eventType: string): Promise<CSVEvent[]> {
    this.loadData();
    return this.events.filter(event => event.event_type === eventType);
  }

  async getProductAnalytics(productId: number): Promise<{
    views: number;
    cartAdds: number;
    purchases: number;
  }> {
    this.loadData();
    const productIdStr = productId.toString();
    
    return {
      views: this.events.filter(e => e.uri.includes(`/product/${productIdStr}`) && e.event_type === 'product').length,
      cartAdds: this.events.filter(e => e.uri.includes('/cart') && e.event_type === 'cart').length,
      purchases: this.events.filter(e => e.uri.includes('/purchase') && e.event_type === 'purchase').length
    };
  }
}

export const csvDataService = new CSVDataService();
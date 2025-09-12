import { BigQuery } from '@google-cloud/bigquery';
import { type ProductWithInventory, type FilterState } from '@shared/schema';

export class BigQueryService {
  private bigquery: BigQuery;
  private projectId: string;
  private datasetId: string;

  constructor() {
    this.projectId = 'gleaming-medium-281915';
    this.datasetId = 'bigquery-public-data.thelook_ecommerce';
    
    this.bigquery = new BigQuery({
      projectId: this.projectId,
      keyFilename: undefined, // No service account needed for public datasets
    });
  }

  private getRandomProductImage(category: string, productName: string): string {
    // Generate deterministic but varied product images based on product info
    const imageTypes = [
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=300&fit=crop',
    ];
    
    const hash = productName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    return imageTypes[Math.abs(hash) % imageTypes.length];
  }

  async getProducts(filters: FilterState = {
    priceRange: [0, 1000],
    categories: [],
    brands: [],
    departments: [],
    sortBy: 'relevance',
    searchQuery: ''
  }, limit: number = 20, offset: number = 0): Promise<{ products: ProductWithInventory[], total: number }> {
    try {
      let whereConditions: string[] = [];
      let queryParams: any[] = [];
      let paramIndex = 0;

      // Price filter
      if (filters.priceRange && filters.priceRange[0] > 0) {
        whereConditions.push(`p.retail_price >= @priceMin`);
        queryParams.push({ name: 'priceMin', parameterType: { type: 'FLOAT64' }, parameterValue: { value: filters.priceRange[0].toString() } });
      }
      
      if (filters.priceRange && filters.priceRange[1] < 1000) {
        whereConditions.push(`p.retail_price <= @priceMax`);
        queryParams.push({ name: 'priceMax', parameterType: { type: 'FLOAT64' }, parameterValue: { value: filters.priceRange[1].toString() } });
      }

      // Category filter
      if (filters.categories && filters.categories.length > 0) {
        const categoriesStr = filters.categories.map(c => `'${c}'`).join(',');
        whereConditions.push(`p.category IN (${categoriesStr})`);
      }

      // Brand filter
      if (filters.brands && filters.brands.length > 0) {
        const brandsStr = filters.brands.map(b => `'${b}'`).join(',');
        whereConditions.push(`p.brand IN (${brandsStr})`);
      }

      // Department filter
      if (filters.departments && filters.departments.length > 0) {
        const deptsStr = filters.departments.map(d => `'${d}'`).join(',');
        whereConditions.push(`p.department IN (${deptsStr})`);
      }

      // Search query
      if (filters.searchQuery && filters.searchQuery.trim()) {
        whereConditions.push(`(LOWER(p.name) LIKE @searchTerm OR LOWER(p.brand) LIKE @searchTerm OR LOWER(p.category) LIKE @searchTerm)`);
        queryParams.push({ 
          name: 'searchTerm', 
          parameterType: { type: 'STRING' }, 
          parameterValue: { value: `%${filters.searchQuery.toLowerCase()}%` } 
        });
      }

      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';

      // Sort logic
      let orderBy = 'ORDER BY p.id';
      switch (filters.sortBy) {
        case 'price-low':
          orderBy = 'ORDER BY p.retail_price ASC';
          break;
        case 'price-high':
          orderBy = 'ORDER BY p.retail_price DESC';
          break;
        case 'name-az':
          orderBy = 'ORDER BY p.name ASC';
          break;
        case 'name-za':
          orderBy = 'ORDER BY p.name DESC';
          break;
        default:
          orderBy = 'ORDER BY p.id';
      }

      const query = `
        WITH product_inventory AS (
          SELECT 
            p.*,
            COUNT(i.id) as total_inventory,
            COUNT(CASE WHEN i.sold_at IS NULL THEN 1 END) as available_quantity,
            MIN(i.created_at) as first_created_at
          FROM \`${this.datasetId}.products\` p
          LEFT JOIN \`${this.datasetId}.inventory_items\` i ON p.id = i.product_id
          ${whereClause}
          GROUP BY p.id, p.cost, p.category, p.name, p.brand, p.retail_price, p.department, p.sku, p.distribution_center_id
        )
        SELECT 
          *,
          CASE WHEN first_created_at >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY) THEN true ELSE false END as is_new,
          CASE WHEN cost < retail_price * 0.7 THEN true ELSE false END as is_sale
        FROM product_inventory
        ${orderBy}
        LIMIT @limit OFFSET @offset
      `;

      queryParams.push(
        { name: 'limit', parameterType: { type: 'INT64' }, parameterValue: { value: limit.toString() } },
        { name: 'offset', parameterType: { type: 'INT64' }, parameterValue: { value: offset.toString() } }
      );

      const options = {
        query,
        params: queryParams.reduce((acc, param) => {
          acc[param.name] = param.parameterValue.value;
          return acc;
        }, {} as any),
        location: 'US'
      };

      const [job] = await this.bigquery.createQueryJob(options);
      const [rows] = await job.getQueryResults();

      // Count total for pagination
      const countQuery = `
        SELECT COUNT(*) as total
        FROM \`${this.datasetId}.products\` p
        ${whereClause}
      `;
      
      const countOptions = {
        query: countQuery,
        params: queryParams.slice(0, -2).reduce((acc, param) => {
          acc[param.name] = param.parameterValue.value;
          return acc;
        }, {} as any),
        location: 'US'
      };

      const [countJob] = await this.bigquery.createQueryJob(countOptions);
      const [countRows] = await countJob.getQueryResults();
      const total = parseInt(countRows[0].total);

      const products: ProductWithInventory[] = rows.map((row: any) => ({
        id: row.id,
        cost: parseFloat(row.cost || '0'),
        category: row.category,
        name: row.name,
        brand: row.brand,
        retailPrice: parseFloat(row.retail_price || '0'),
        department: row.department,
        sku: row.sku,
        distributionCenterId: row.distribution_center_id,
        availableQuantity: parseInt(row.available_quantity || '0'),
        isNew: row.is_new === 'true',
        isSale: row.is_sale === 'true',
        images: [this.getRandomProductImage(row.category, row.name)]
      }));

      return { products, total };
    } catch (error) {
      console.error('Error fetching products from BigQuery:', error);
      throw new Error('Failed to fetch products');
    }
  }

  async getCategories(): Promise<string[]> {
    try {
      const query = `
        SELECT DISTINCT category
        FROM \`${this.datasetId}.products\`
        WHERE category IS NOT NULL
        ORDER BY category
      `;

      const options = {
        query,
        location: 'US'
      };

      const [job] = await this.bigquery.createQueryJob(options);
      const [rows] = await job.getQueryResults();
      
      return rows.map((row: any) => row.category);
    } catch (error) {
      console.error('Error fetching categories from BigQuery:', error);
      throw new Error('Failed to fetch categories');
    }
  }

  async getBrands(): Promise<string[]> {
    try {
      const query = `
        SELECT DISTINCT brand
        FROM \`${this.datasetId}.products\`
        WHERE brand IS NOT NULL
        ORDER BY brand
        LIMIT 50
      `;

      const options = {
        query,
        location: 'US'
      };

      const [job] = await this.bigquery.createQueryJob(options);
      const [rows] = await job.getQueryResults();
      
      return rows.map((row: any) => row.brand);
    } catch (error) {
      console.error('Error fetching brands from BigQuery:', error);
      throw new Error('Failed to fetch brands');
    }
  }

  async getDepartments(): Promise<string[]> {
    try {
      const query = `
        SELECT DISTINCT department
        FROM \`${this.datasetId}.products\`
        WHERE department IS NOT NULL
        ORDER BY department
      `;

      const options = {
        query,
        location: 'US'
      };

      const [job] = await this.bigquery.createQueryJob(options);
      const [rows] = await job.getQueryResults();
      
      return rows.map((row: any) => row.department);
    } catch (error) {
      console.error('Error fetching departments from BigQuery:', error);
      throw new Error('Failed to fetch departments');
    }
  }

  async getProductById(id: number): Promise<ProductWithInventory | null> {
    try {
      const query = `
        SELECT 
          p.*,
          COUNT(i.id) as total_inventory,
          COUNT(CASE WHEN i.sold_at IS NULL THEN 1 END) as available_quantity,
          MIN(i.created_at) as first_created_at
        FROM \`${this.datasetId}.products\` p
        LEFT JOIN \`${this.datasetId}.inventory_items\` i ON p.id = i.product_id
        WHERE p.id = @productId
        GROUP BY p.id, p.cost, p.category, p.name, p.brand, p.retail_price, p.department, p.sku, p.distribution_center_id
      `;

      const options = {
        query,
        params: { productId: id },
        location: 'US'
      };

      const [job] = await this.bigquery.createQueryJob(options);
      const [rows] = await job.getQueryResults();

      if (rows.length === 0) return null;

      const row = rows[0];
      return {
        id: row.id,
        cost: parseFloat(row.cost || '0'),
        category: row.category,
        name: row.name,
        brand: row.brand,
        retailPrice: parseFloat(row.retail_price || '0'),
        department: row.department,
        sku: row.sku,
        distributionCenterId: row.distribution_center_id,
        availableQuantity: parseInt(row.available_quantity || '0'),
        isNew: new Date(row.first_created_at) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        isSale: parseFloat(row.cost || '0') < parseFloat(row.retail_price || '0') * 0.7,
        images: [this.getRandomProductImage(row.category, row.name)]
      };
    } catch (error) {
      console.error('Error fetching product by ID from BigQuery:', error);
      throw new Error('Failed to fetch product');
    }
  }
}

export const bigQueryService = new BigQueryService();
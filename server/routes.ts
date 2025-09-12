import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { bigQueryService } from "./bigquery-service";
import { mockDataService } from "./mock-data-service";
import { csvDataService } from "./csv-data-service";
import { type FilterState } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Products API
  app.get("/api/products", async (req, res) => {
    try {
      const {
        page = 1,
        limit = 20,
        category,
        brand,
        department,
        priceMin,
        priceMax,
        search,
        sortBy = 'relevance'
      } = req.query;

      const filters: FilterState = {
        priceRange: [
          priceMin ? parseFloat(priceMin as string) : 0,
          priceMax ? parseFloat(priceMax as string) : 1000
        ],
        categories: category ? [category as string] : [],
        brands: brand ? [brand as string] : [],
        departments: department ? [department as string] : [],
        sortBy: sortBy as string,
        searchQuery: search as string || ''
      };

      const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
      // Use real BigQuery CSV data
      const result = await csvDataService.getProducts(filters, parseInt(limit as string), offset);

      res.json({
        products: result.products,
        total: result.total,
        page: parseInt(page as string),
        totalPages: Math.ceil(result.total / parseInt(limit as string))
      });
    } catch (error) {
      console.error('Error in /api/products:', error);
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  // Individual product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const productId = parseInt(req.params.id);
      const product = await csvDataService.getProductById(productId);
      
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      
      res.json(product);
    } catch (error) {
      console.error('Error in /api/products/:id:', error);
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  });

  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await csvDataService.getCategories();
      res.json(categories);
    } catch (error) {
      console.error('Error in /api/categories:', error);
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  });

  // Brands
  app.get("/api/brands", async (req, res) => {
    try {
      const brands = await csvDataService.getBrands();
      res.json(brands);
    } catch (error) {
      console.error('Error in /api/brands:', error);
      res.status(500).json({ error: 'Failed to fetch brands' });
    }
  });

  // Departments
  app.get("/api/departments", async (req, res) => {
    try {
      const departments = await csvDataService.getDepartments();
      res.json(departments);
    } catch (error) {
      console.error('Error in /api/departments:', error);
      res.status(500).json({ error: 'Failed to fetch departments' });
    }
  });

  // Cart management
  app.get("/api/cart/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const cartItems = await storage.getCartItems(sessionId);
      res.json(cartItems);
    } catch (error) {
      console.error('Error in /api/cart/:sessionId:', error);
      res.status(500).json({ error: 'Failed to fetch cart' });
    }
  });

  app.post("/api/cart/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { productId, quantity, price } = req.body;
      
      await storage.addToCart(sessionId, { productId, quantity, price });
      res.json({ success: true });
    } catch (error) {
      console.error('Error in POST /api/cart/:sessionId:', error);
      res.status(500).json({ error: 'Failed to add to cart' });
    }
  });

  app.put("/api/cart/:sessionId/:productId", async (req, res) => {
    try {
      const { sessionId, productId } = req.params;
      const { quantity } = req.body;
      
      await storage.updateCartItem(sessionId, parseInt(productId), quantity);
      res.json({ success: true });
    } catch (error) {
      console.error('Error in PUT /api/cart/:sessionId/:productId:', error);
      res.status(500).json({ error: 'Failed to update cart item' });
    }
  });

  app.delete("/api/cart/:sessionId/:productId", async (req, res) => {
    try {
      const { sessionId, productId } = req.params;
      
      await storage.removeFromCart(sessionId, parseInt(productId));
      res.json({ success: true });
    } catch (error) {
      console.error('Error in DELETE /api/cart/:sessionId/:productId:', error);
      res.status(500).json({ error: 'Failed to remove from cart' });
    }
  });

  app.delete("/api/cart/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      await storage.clearCart(sessionId);
      res.json({ success: true });
    } catch (error) {
      console.error('Error in DELETE /api/cart/:sessionId:', error);
      res.status(500).json({ error: 'Failed to clear cart' });
    }
  });

  // Export endpoint for Vertex AI Search for Commerce
  app.get("/api/export/vertex-ai", async (req, res) => {
    try {
      const vertexAIFormat = await csvDataService.exportVertexAIFormat();
      res.setHeader('Content-Type', 'application/x-ndjson');
      res.setHeader('Content-Disposition', 'attachment; filename="products-vertex-ai.jsonl"');
      res.send(vertexAIFormat.join('\n'));
    } catch (error) {
      console.error('Error in /api/export/vertex-ai:', error);
      res.status(500).json({ error: 'Failed to export Vertex AI format' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

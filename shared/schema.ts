import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table matching BigQuery schema
export const users = pgTable("users", {
  id: integer("id").primaryKey(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  email: text("email"),
  age: integer("age"),
  gender: text("gender"),
  state: text("state"),
  streetAddress: text("street_address"),
  postalCode: text("postal_code"),
  city: text("city"),
  country: text("country"),
  latitude: decimal("latitude"),
  longitude: decimal("longitude"),
  trafficSource: text("traffic_source"),
  createdAt: timestamp("created_at")
});

// Products table matching BigQuery schema
export const products = pgTable("products", {
  id: integer("id").primaryKey(),
  cost: decimal("cost"),
  category: text("category"),
  name: text("name"),
  brand: text("brand"),
  retailPrice: decimal("retail_price"),
  department: text("department"),
  sku: text("sku"),
  distributionCenterId: integer("distribution_center_id")
});

// Inventory items table matching BigQuery schema
export const inventoryItems = pgTable("inventory_items", {
  id: integer("id").primaryKey(),
  productId: integer("product_id"),
  createdAt: timestamp("created_at"),
  soldAt: timestamp("sold_at"),
  cost: decimal("cost"),
  productCategory: text("product_category"),
  productName: text("product_name"),
  productBrand: text("product_brand"),
  productRetailPrice: decimal("product_retail_price"),
  productDepartment: text("product_department"),
  productSku: text("product_sku"),
  productDistributionCenterId: integer("product_distribution_center_id")
});

// Distribution centers table matching BigQuery schema
export const distributionCenters = pgTable("distribution_centers", {
  id: integer("id").primaryKey(),
  name: text("name"),
  latitude: decimal("latitude"),
  longitude: decimal("longitude")
});

// Orders table matching BigQuery schema
export const orders = pgTable("orders", {
  orderId: integer("order_id").primaryKey(),
  userId: integer("user_id"),
  status: text("status"),
  gender: text("gender"),
  createdAt: timestamp("created_at"),
  returnedAt: timestamp("returned_at"),
  shippedAt: timestamp("shipped_at"),
  deliveredAt: timestamp("delivered_at"),
  numOfItem: integer("num_of_item")
});

// Order items table matching BigQuery schema
export const orderItems = pgTable("order_items", {
  id: integer("id").primaryKey(),
  orderId: integer("order_id"),
  userId: integer("user_id"),
  productId: integer("product_id"),
  inventoryItemId: integer("inventory_item_id"),
  status: text("status"),
  createdAt: timestamp("created_at"),
  shippedAt: timestamp("shipped_at"),
  deliveredAt: timestamp("delivered_at"),
  returnedAt: timestamp("returned_at"),
  salePrice: decimal("sale_price")
});

// Create insert schemas
export const insertUserSchema = createInsertSchema(users);
export const insertProductSchema = createInsertSchema(products);
export const insertInventoryItemSchema = createInsertSchema(inventoryItems);
export const insertDistributionCenterSchema = createInsertSchema(distributionCenters);
export const insertOrderSchema = createInsertSchema(orders);
export const insertOrderItemSchema = createInsertSchema(orderItems);

// Create types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InventoryItem = typeof inventoryItems.$inferSelect;
export type InsertInventoryItem = z.infer<typeof insertInventoryItemSchema>;
export type DistributionCenter = typeof distributionCenters.$inferSelect;
export type InsertDistributionCenter = z.infer<typeof insertDistributionCenterSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;

// Frontend-specific types
export interface ProductWithInventory extends Product {
  title: string; // Required by Vertex AI Search for Commerce
  availableQuantity: number;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK' | 'PREORDER' | 'BACKORDER'; // Vertex AI Search format
  isNew: boolean;
  isSale: boolean;
  images: string[];
}

export interface CartItem {
  productId: number;
  quantity: number;
  price: number;
}

export interface FilterState {
  priceRange: [number, number];
  categories: string[];
  brands: string[];
  departments: string[];
  sortBy: string;
  searchQuery: string;
}

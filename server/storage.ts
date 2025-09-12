import { type User, type InsertUser, type Product, type ProductWithInventory, type CartItem, type FilterState } from "@shared/schema";

// Storage interface for local cart and user session management
export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Cart management (local storage)
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addToCart(sessionId: string, item: CartItem): Promise<void>;
  updateCartItem(sessionId: string, productId: number, quantity: number): Promise<void>;
  removeFromCart(sessionId: string, productId: number): Promise<void>;
  clearCart(sessionId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private carts: Map<string, CartItem[]>;

  constructor() {
    this.users = new Map();
    this.carts = new Map();
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = Math.floor(Math.random() * 100000);
    const user: User = { 
      id,
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      email: insertUser.email || null,
      age: insertUser.age || null,
      gender: insertUser.gender || null,
      state: insertUser.state || null,
      streetAddress: insertUser.streetAddress || null,
      postalCode: insertUser.postalCode || null,
      city: insertUser.city || null,
      country: insertUser.country || null,
      latitude: insertUser.latitude || null,
      longitude: insertUser.longitude || null,
      trafficSource: insertUser.trafficSource || null,
      createdAt: insertUser.createdAt || null
    };
    this.users.set(id, user);
    return user;
  }

  // Cart management methods
  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return this.carts.get(sessionId) || [];
  }

  async addToCart(sessionId: string, item: CartItem): Promise<void> {
    const cartItems = this.carts.get(sessionId) || [];
    const existingItem = cartItems.find(i => i.productId === item.productId);
    
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      cartItems.push(item);
    }
    
    this.carts.set(sessionId, cartItems);
  }

  async updateCartItem(sessionId: string, productId: number, quantity: number): Promise<void> {
    const cartItems = this.carts.get(sessionId) || [];
    const item = cartItems.find(i => i.productId === productId);
    
    if (item) {
      if (quantity <= 0) {
        await this.removeFromCart(sessionId, productId);
      } else {
        item.quantity = quantity;
        this.carts.set(sessionId, cartItems);
      }
    }
  }

  async removeFromCart(sessionId: string, productId: number): Promise<void> {
    const cartItems = this.carts.get(sessionId) || [];
    const updatedCart = cartItems.filter(i => i.productId !== productId);
    this.carts.set(sessionId, updatedCart);
  }

  async clearCart(sessionId: string): Promise<void> {
    this.carts.delete(sessionId);
  }
}

export const storage = new MemStorage();

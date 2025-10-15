import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";
import {
  users,
  products,
  services,
  orders,
  quotes,
  favorites,
  type User,
  type UpsertUser,
  type InsertProduct,
  type Product,
  type InsertService,
  type Service,
  type InsertOrder,
  type Order,
  type InsertQuote,
  type Quote,
  type InsertFavorite,
  type Favorite,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProfile(userId: string, data: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Product operations
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined>;
  getProduct(id: string): Promise<Product | undefined>;
  getAllProducts(): Promise<Product[]>;
  getProductsBySupplier(supplierId: string): Promise<Product[]>;
  incrementProductViews(id: string): Promise<void>;

  // Service operations
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, data: Partial<Service>): Promise<Service | undefined>;
  getService(id: string): Promise<Service | undefined>;
  getAllServices(): Promise<Service[]>;
  getServicesByProvider(providerId: string): Promise<Service[]>;
  incrementServiceViews(id: string): Promise<void>;

  // Order operations
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByClient(clientId: string): Promise<Order[]>;
  getOrdersByProduct(productId: string): Promise<Order[]>;

  // Quote operations
  createQuote(quote: InsertQuote): Promise<Quote>;
  getQuotesByClient(clientId: string): Promise<Quote[]>;
  getQuotesByProvider(providerId: string): Promise<Quote[]>;
  updateQuote(id: string, data: Partial<Quote>): Promise<Quote | undefined>;

  // Favorite operations
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  getFavoritesByUser(userId: string): Promise<Favorite[]>;
  deleteFavorite(id: string): Promise<void>;
}

export class DbStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async upsertUser(user: UpsertUser): Promise<User> {
    const existing = user.email ? await this.getUserByEmail(user.email) : undefined;
    
    if (existing) {
      const [updated] = await db
        .update(users)
        .set({
          ...user,
          updatedAt: new Date(),
        })
        .where(eq(users.id, existing.id))
        .returning();
      return updated;
    }

    const [created] = await db.insert(users).values(user).returning();
    return created;
  }

  async updateUserProfile(userId: string, data: Partial<User>): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  // Product operations
  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }

  async updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined> {
    const [updated] = await db
      .update(products)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(products.id, id))
      .returning();
    return updated;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getProductsBySupplier(supplierId: string): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(eq(products.supplierId, supplierId))
      .orderBy(desc(products.createdAt));
  }

  async incrementProductViews(id: string): Promise<void> {
    const product = await this.getProduct(id);
    if (product) {
      const newViews = (parseInt(product.views || "0") + 1).toString();
      await db
        .update(products)
        .set({ views: newViews })
        .where(eq(products.id, id));
    }
  }

  // Service operations
  async createService(service: InsertService): Promise<Service> {
    const [created] = await db.insert(services).values(service).returning();
    return created;
  }

  async updateService(id: string, data: Partial<Service>): Promise<Service | undefined> {
    const [updated] = await db
      .update(services)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(services.id, id))
      .returning();
    return updated;
  }

  async getService(id: string): Promise<Service | undefined> {
    const result = await db.select().from(services).where(eq(services.id, id));
    return result[0];
  }

  async getAllServices(): Promise<Service[]> {
    return await db.select().from(services).orderBy(desc(services.createdAt));
  }

  async getServicesByProvider(providerId: string): Promise<Service[]> {
    return await db
      .select()
      .from(services)
      .where(eq(services.providerId, providerId))
      .orderBy(desc(services.createdAt));
  }

  async incrementServiceViews(id: string): Promise<void> {
    const service = await this.getService(id);
    if (service) {
      const newViews = (parseInt(service.views || "0") + 1).toString();
      await db
        .update(services)
        .set({ views: newViews })
        .where(eq(services.id, id));
    }
  }

  // Order operations
  async createOrder(order: InsertOrder): Promise<Order> {
    const [created] = await db.insert(orders).values(order).returning();
    return created;
  }

  async getOrdersByClient(clientId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.clientId, clientId))
      .orderBy(desc(orders.createdAt));
  }

  async getOrdersByProduct(productId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.productId, productId))
      .orderBy(desc(orders.createdAt));
  }

  // Quote operations
  async createQuote(quote: InsertQuote): Promise<Quote> {
    const [created] = await db.insert(quotes).values(quote).returning();
    return created;
  }

  async getQuotesByClient(clientId: string): Promise<Quote[]> {
    return await db
      .select()
      .from(quotes)
      .where(eq(quotes.clientId, clientId))
      .orderBy(desc(quotes.createdAt));
  }

  async getQuotesByProvider(providerId: string): Promise<Quote[]> {
    // Get all services for this provider
    const providerServices = await db
      .select()
      .from(services)
      .where(eq(services.providerId, providerId));
    
    const serviceIds = providerServices.map(s => s.id);
    
    if (serviceIds.length === 0) {
      return [];
    }

    // Get quotes for these services
    const allQuotes = await db
      .select()
      .from(quotes)
      .orderBy(desc(quotes.createdAt));

    return allQuotes.filter(q => serviceIds.includes(q.serviceId));
  }

  async updateQuote(id: string, data: Partial<Quote>): Promise<Quote | undefined> {
    const [updated] = await db
      .update(quotes)
      .set(data)
      .where(eq(quotes.id, id))
      .returning();
    return updated;
  }

  // Favorite operations
  async createFavorite(favorite: InsertFavorite): Promise<Favorite> {
    const [created] = await db.insert(favorites).values(favorite).returning();
    return created;
  }

  async getFavoritesByUser(userId: string): Promise<Favorite[]> {
    return await db
      .select()
      .from(favorites)
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt));
  }

  async deleteFavorite(id: string): Promise<void> {
    await db.delete(favorites).where(eq(favorites.id, id));
  }
}

export const storage = new DbStorage();

import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertProductSchema,
  insertServiceSchema,
  insertOrderSchema,
  insertQuoteSchema,
  insertFavoriteSchema,
} from "@shared/schema";
import { z } from "zod";

// Middleware to check authentication
function requireAuth(req: Request, res: Response, next: Function) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

// Middleware to check admin role
function requireAdmin(req: Request, res: Response, next: Function) {
  if (!req.isAuthenticated() || req.user?.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// Middleware to check supplier role
function requireSupplier(req: Request, res: Response, next: Function) {
  if (!req.isAuthenticated() || (req.user?.role !== "fournisseur" && req.user?.role !== "admin")) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// Middleware to check provider role
function requireProvider(req: Request, res: Response, next: Function) {
  if (!req.isAuthenticated() || (req.user?.role !== "prestataire" && req.user?.role !== "admin")) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// Middleware to check client role
function requireClient(req: Request, res: Response, next: Function) {
  if (!req.isAuthenticated() || req.user?.role !== "client") {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth route - Get current user
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ===== USER ROUTES =====
  
  // Update user profile
  app.put("/api/user/profile", requireAuth, async (req: Request, res: Response) => {
    try {
      const userId = req.user!.id;
      const updates = req.body;
      
      const updated = await storage.updateUserProfile(userId, updates);
      if (!updated) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json(updated);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== PRODUCT ROUTES =====
  
  // Get all approved products (public)
  app.get("/api/products", async (req: Request, res: Response) => {
    try {
      const allProducts = await storage.getAllProducts();
      const approved = allProducts.filter(p => p.status === "approved");
      res.json(approved);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get product by ID with view increment
  app.get("/api/products/:id", async (req: Request, res: Response) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      // Increment views
      await storage.incrementProductViews(req.params.id);
      
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get my products (supplier only)
  app.get("/api/products/mine", requireSupplier, async (req: Request, res: Response) => {
    try {
      const products = await storage.getProductsBySupplier(req.user!.id);
      res.json(products);
    } catch (error) {
      console.error("Error fetching my products:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create product (supplier only)
  app.post("/api/products", requireSupplier, async (req: Request, res: Response) => {
    try {
      const data = insertProductSchema.parse({
        ...req.body,
        supplierId: req.user!.id,
      });
      
      const product = await storage.createProduct(data);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating product:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update product (supplier only, own products)
  app.put("/api/products/:id", requireSupplier, async (req: Request, res: Response) => {
    try {
      const product = await storage.getProduct(req.params.id);
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      if (product.supplierId !== req.user!.id && req.user!.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
      }
      
      const updated = await storage.updateProduct(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== SERVICE ROUTES =====
  
  // Get all approved services (public)
  app.get("/api/services", async (req: Request, res: Response) => {
    try {
      const allServices = await storage.getAllServices();
      const approved = allServices.filter(s => s.status === "approved");
      res.json(approved);
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get service by ID with view increment
  app.get("/api/services/:id", async (req: Request, res: Response) => {
    try {
      const service = await storage.getService(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      // Increment views
      await storage.incrementServiceViews(req.params.id);
      
      res.json(service);
    } catch (error) {
      console.error("Error fetching service:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get my services (provider only)
  app.get("/api/services/mine", requireProvider, async (req: Request, res: Response) => {
    try {
      const services = await storage.getServicesByProvider(req.user!.id);
      res.json(services);
    } catch (error) {
      console.error("Error fetching my services:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create service (provider only)
  app.post("/api/services", requireProvider, async (req: Request, res: Response) => {
    try {
      const data = insertServiceSchema.parse({
        ...req.body,
        providerId: req.user!.id,
      });
      
      const service = await storage.createService(data);
      res.status(201).json(service);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating service:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update service (provider only, own services)
  app.put("/api/services/:id", requireProvider, async (req: Request, res: Response) => {
    try {
      const service = await storage.getService(req.params.id);
      
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      if (service.providerId !== req.user!.id && req.user!.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
      }
      
      const updated = await storage.updateService(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating service:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== ORDER ROUTES =====
  
  // Get my orders (authenticated users)
  app.get("/api/orders", requireAuth, async (req: Request, res: Response) => {
    try {
      const orders = await storage.getOrdersByClient(req.user!.id);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create order (client only)
  app.post("/api/orders", requireClient, async (req: Request, res: Response) => {
    try {
      const data = insertOrderSchema.parse({
        ...req.body,
        clientId: req.user!.id,
      });
      
      const order = await storage.createOrder(data);
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== QUOTE ROUTES =====
  
  // Get my quotes (authenticated users)
  app.get("/api/quotes", requireAuth, async (req: Request, res: Response) => {
    try {
      let quotes;
      
      if (req.user!.role === "client") {
        quotes = await storage.getQuotesByClient(req.user!.id);
      } else if (req.user!.role === "prestataire") {
        quotes = await storage.getQuotesByProvider(req.user!.id);
      } else {
        quotes = [];
      }
      
      res.json(quotes);
    } catch (error) {
      console.error("Error fetching quotes:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create quote (client only)
  app.post("/api/quotes", requireClient, async (req: Request, res: Response) => {
    try {
      const data = insertQuoteSchema.parse({
        ...req.body,
        clientId: req.user!.id,
      });
      
      const quote = await storage.createQuote(data);
      res.status(201).json(quote);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating quote:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update quote status (provider only)
  app.put("/api/quotes/:id", requireProvider, async (req: Request, res: Response) => {
    try {
      const updated = await storage.updateQuote(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Quote not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating quote:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== FAVORITE ROUTES =====
  
  // Get my favorites (authenticated users)
  app.get("/api/favorites", requireAuth, async (req: Request, res: Response) => {
    try {
      const favorites = await storage.getFavoritesByUser(req.user!.id);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Add favorite (authenticated users)
  app.post("/api/favorites", requireAuth, async (req: Request, res: Response) => {
    try {
      const data = insertFavoriteSchema.parse({
        ...req.body,
        userId: req.user!.id,
      });
      
      const favorite = await storage.createFavorite(data);
      res.status(201).json(favorite);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating favorite:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Delete favorite (authenticated users)
  app.delete("/api/favorites/:id", requireAuth, async (req: Request, res: Response) => {
    try {
      await storage.deleteFavorite(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting favorite:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // ===== ADMIN ROUTES =====
  
  // Get all products (admin only)
  app.get("/api/admin/products", requireAdmin, async (req: Request, res: Response) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching all products:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update product status (admin only)
  app.put("/api/admin/products/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const updated = await storage.updateProduct(req.params.id, { status });
      
      if (!updated) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      res.json(updated);
    } catch (error) {
      console.error("Error updating product status:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get all services (admin only)
  app.get("/api/admin/services", requireAdmin, async (req: Request, res: Response) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching all services:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update service status (admin only)
  app.put("/api/admin/services/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const updated = await storage.updateService(req.params.id, { status });
      
      if (!updated) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      res.json(updated);
    } catch (error) {
      console.error("Error updating service status:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get all users (admin only)
  app.get("/api/admin/users", requireAdmin, async (req: Request, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching all users:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

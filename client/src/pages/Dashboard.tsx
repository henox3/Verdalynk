import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Package,
  Briefcase,
  ShoppingCart,
  FileText,
  Heart,
  Eye,
  TrendingUp,
  Users,
  Plus
} from "lucide-react";
import type { Product, Service, Order, Quote, Favorite } from "@shared/schema";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Non autorisé",
        description: "Vous devez être connecté. Redirection...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products/mine"],
    enabled: isAuthenticated && (user?.role === "fournisseur" || user?.role === "admin"),
  });

  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["/api/services/mine"],
    enabled: isAuthenticated && (user?.role === "prestataire" || user?.role === "admin"),
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated,
  });

  const { data: quotes = [] } = useQuery<Quote[]>({
    queryKey: ["/api/quotes"],
    enabled: isAuthenticated,
  });

  const { data: favorites = [] } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
    enabled: isAuthenticated && user?.role === "client",
  });

  if (isLoading || !isAuthenticated || !user) {
    return null;
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      pending: { variant: "secondary", label: "En attente" },
      approved: { variant: "default", label: "Approuvé" },
      rejected: { variant: "destructive", label: "Rejeté" },
      confirmed: { variant: "default", label: "Confirmé" },
      completed: { variant: "default", label: "Complété" },
      cancelled: { variant: "destructive", label: "Annulé" },
      responded: { variant: "default", label: "Répondu" },
      accepted: { variant: "default", label: "Accepté" },
    };
    return variants[status] || { variant: "secondary", label: status };
  };

  // Supplier Dashboard
  if (user.role === "fournisseur") {
    const totalViews = products.reduce((sum, p) => sum + parseInt(p.views || "0"), 0);
    const pendingProducts = products.filter(p => p.status === "pending").length;
    const approvedProducts = products.filter(p => p.status === "approved").length;

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2">
              Tableau de bord Fournisseur
            </h1>
            <p className="text-muted-foreground">
              Bienvenue, {user.firstName} {user.lastName}
            </p>
          </div>
          <Button asChild data-testid="button-add-product">
            <Link href="/dashboard/products/new">
              <a className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Ajouter un produit
              </a>
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total produits</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-products">{products.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approuvés</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedProducts}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingProducts}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vues totales</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalViews}</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Products */}
        <Card>
          <CardHeader>
            <CardTitle>Mes produits</CardTitle>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aucun produit. Ajoutez votre premier produit!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {products.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex items-center justify-between gap-4 p-4 rounded-lg border" data-testid={`product-item-${product.id}`}>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{product.title}</p>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">{product.price} €</p>
                        <p className="text-sm text-muted-foreground">{product.views} vues</p>
                      </div>
                      <Badge {...getStatusBadge(product.status)}>{getStatusBadge(product.status).label}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Service Provider Dashboard
  if (user.role === "prestataire") {
    const totalViews = services.reduce((sum, s) => sum + parseInt(s.views || "0"), 0);
    const pendingServices = services.filter(s => s.status === "pending").length;
    const approvedServices = services.filter(s => s.status === "approved").length;

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold mb-2">
              Tableau de bord Prestataire
            </h1>
            <p className="text-muted-foreground">
              Bienvenue, {user.firstName} {user.lastName}
            </p>
          </div>
          <Button asChild data-testid="button-add-service">
            <Link href="/dashboard/services/new">
              <a className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Ajouter un service
              </a>
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total services</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-services">{services.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approuvés</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedServices}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Demandes de devis</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quotes.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vues totales</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalViews}</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Services */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Mes services</CardTitle>
          </CardHeader>
          <CardContent>
            {services.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aucun service. Ajoutez votre premier service!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {services.slice(0, 5).map((service) => (
                  <div key={service.id} className="flex items-center justify-between gap-4 p-4 rounded-lg border" data-testid={`service-item-${service.id}`}>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{service.title}</p>
                      <p className="text-sm text-muted-foreground">{service.serviceType}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{service.views} vues</p>
                      </div>
                      <Badge {...getStatusBadge(service.status)}>{getStatusBadge(service.status).label}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quote Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Demandes de devis récentes</CardTitle>
          </CardHeader>
          <CardContent>
            {quotes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Aucune demande de devis</p>
              </div>
            ) : (
              <div className="space-y-4">
                {quotes.slice(0, 5).map((quote) => (
                  <div key={quote.id} className="p-4 rounded-lg border" data-testid={`quote-item-${quote.id}`}>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <p className="text-sm text-muted-foreground">{quote.message}</p>
                      <Badge {...getStatusBadge(quote.status)}>{getStatusBadge(quote.status).label}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(quote.createdAt!).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Client Dashboard
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold mb-2">
          Tableau de bord Client
        </h1>
        <p className="text-muted-foreground">
          Bienvenue, {user.firstName} {user.lastName}
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mes commandes</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-orders">{orders.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Demandes de devis</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quotes.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Favoris</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{favorites.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Commandes récentes</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Aucune commande</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between gap-4 p-4 rounded-lg border" data-testid={`order-item-${order.id}`}>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">Commande #{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.createdAt!).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-medium">{order.totalAmount} €</p>
                    <Badge {...getStatusBadge(order.status)}>{getStatusBadge(order.status).label}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quote Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Mes demandes de devis</CardTitle>
        </CardHeader>
        <CardContent>
          {quotes.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Aucune demande de devis</p>
            </div>
          ) : (
            <div className="space-y-4">
              {quotes.slice(0, 5).map((quote) => (
                <div key={quote.id} className="p-4 rounded-lg border" data-testid={`quote-item-${quote.id}`}>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <p className="text-sm">{quote.message}</p>
                    <Badge {...getStatusBadge(quote.status)}>{getStatusBadge(quote.status).label}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(quote.createdAt!).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

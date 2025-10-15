import { useRoute, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  ArrowLeft, 
  MapPin, 
  Euro, 
  Package, 
  ShoppingCart,
  Heart,
  Eye,
  User
} from "lucide-react";
import { useState } from "react";
import type { Product } from "@shared/schema";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState("1");

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", params?.id],
    enabled: !!params?.id,
  });

  const orderMutation = useMutation({
    mutationFn: async () => {
      if (!product) return;
      await apiRequest("POST", "/api/orders", {
        productId: product.id,
        quantity,
        totalAmount: (parseFloat(product.price) * parseInt(quantity)).toFixed(2),
      });
    },
    onSuccess: () => {
      toast({
        title: "Commande créée",
        description: "Votre commande a été enregistrée avec succès",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Non autorisé",
          description: "Veuillez vous connecter pour passer commande",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de créer la commande",
        variant: "destructive",
      });
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: async () => {
      if (!product) return;
      await apiRequest("POST", "/api/favorites", {
        productId: product.id,
      });
    },
    onSuccess: () => {
      toast({
        title: "Ajouté aux favoris",
        description: "Le produit a été ajouté à vos favoris",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Non autorisé",
          description: "Veuillez vous connecter pour ajouter aux favoris",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter aux favoris",
        variant: "destructive",
      });
    },
  });

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      solaire: "Solaire",
      biomasse: "Biomasse",
      eolien: "Éolien",
      hydro: "Hydro",
      autre: "Autre"
    };
    return labels[category] || category;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-video bg-muted rounded-xl" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="p-12 text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Produit non trouvé</h3>
          <Button asChild className="mt-4">
            <Link href="/products">
              <a>Retour aux produits</a>
            </Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button variant="ghost" asChild className="mb-6" data-testid="button-back">
        <Link href="/products">
          <a className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retour aux produits
          </a>
        </Link>
      </Button>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img 
              src={product.imageUrl} 
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Package className="h-32 w-32 text-primary/40" />
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-4">{getCategoryLabel(product.category)}</Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-product-title">
              {product.title}
            </h1>
            <p className="text-muted-foreground text-lg">
              {product.description}
            </p>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{product.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              <span>{product.views} vues</span>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <Euro className="h-6 w-6 text-primary" />
            <span className="font-display text-4xl font-bold" data-testid="text-product-price">
              {product.price}
            </span>
            <span className="text-muted-foreground">€</span>
          </div>

          {isAuthenticated && user?.role === "client" && (
            <Card className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quantité</label>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  data-testid="input-quantity"
                />
              </div>
              
              <div className="flex gap-3">
                <Button 
                  className="flex-1" 
                  onClick={() => orderMutation.mutate()}
                  disabled={orderMutation.isPending}
                  data-testid="button-order"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {orderMutation.isPending ? "En cours..." : "Commander"}
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => favoriteMutation.mutate()}
                  disabled={favoriteMutation.isPending}
                  data-testid="button-favorite"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          )}

          {!isAuthenticated && (
            <Card className="p-6">
              <p className="text-muted-foreground mb-4">
                Connectez-vous pour commander ce produit
              </p>
              <Button asChild className="w-full" data-testid="button-login">
                <a href="/api/login">Se connecter</a>
              </Button>
            </Card>
          )}
        </div>
      </div>

      {/* Technical Specs */}
      {product.technicalSpecs && (
        <Card className="p-6">
          <h2 className="font-display text-2xl font-bold mb-6">
            Spécifications techniques
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(product.technicalSpecs as Record<string, any>).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b">
                <span className="font-medium">{key}</span>
                <span className="text-muted-foreground">{String(value)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Supplier Info */}
      <Card className="p-6 mt-6">
        <h2 className="font-display text-2xl font-bold mb-4">
          Informations fournisseur
        </h2>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="font-medium">Fournisseur vérifié</p>
            <p className="text-sm text-muted-foreground">
              Contactez le fournisseur pour plus d'informations
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

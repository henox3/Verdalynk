import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MapPin, Euro, Package } from "lucide-react";
import type { Product } from "@shared/schema";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState("");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesLocation = !locationFilter || product.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesLocation && product.status === "approved";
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

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      solaire: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500",
      biomasse: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500",
      eolien: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500",
      hydro: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-500",
      autre: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-500"
    };
    return colors[category] || colors.autre;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Marketplace Produits
        </h1>
        <p className="text-muted-foreground text-lg">
          Découvrez notre sélection de produits d'énergie renouvelable de fournisseurs vérifiés
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 p-6 bg-muted/30 rounded-xl space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger data-testid="select-category">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les catégories</SelectItem>
              <SelectItem value="solaire">Solaire</SelectItem>
              <SelectItem value="biomasse">Biomasse</SelectItem>
              <SelectItem value="eolien">Éolien</SelectItem>
              <SelectItem value="hydro">Hydro</SelectItem>
              <SelectItem value="autre">Autre</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Localisation..."
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="pl-10"
              data-testid="input-location"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground" data-testid="text-results-count">
          {filteredProducts.length} produit{filteredProducts.length !== 1 ? 's' : ''} trouvé{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-2">
                <div className="aspect-video bg-muted rounded-md" />
                <div className="h-4 bg-muted rounded w-3/4" />
              </CardHeader>
              <CardContent>
                <div className="h-3 bg-muted rounded w-full mb-2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <Card className="p-12 text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Aucun produit trouvé</h3>
          <p className="text-muted-foreground">
            Essayez de modifier vos critères de recherche
          </p>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`card-product-${product.id}`}>
              <CardHeader className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative overflow-hidden">
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Package className="h-16 w-16 text-primary/40" />
                  )}
                  <Badge className={`absolute top-2 left-2 ${getCategoryColor(product.category)}`}>
                    {getCategoryLabel(product.category)}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-4 space-y-2">
                <h3 className="font-semibold text-lg line-clamp-1" data-testid={`text-product-title-${product.id}`}>
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{product.location}</span>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                  <Euro className="h-4 w-4 text-primary" />
                  <span className="font-bold text-lg" data-testid={`text-price-${product.id}`}>
                    {product.price}
                  </span>
                </div>
                <Button size="sm" asChild data-testid={`button-view-${product.id}`}>
                  <Link href={`/products/${product.id}`}>
                    <a>Voir détails</a>
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

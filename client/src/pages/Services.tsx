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
import { Search, MapPin, Briefcase } from "lucide-react";
import type { Service } from "@shared/schema";

export default function Services() {
  const [searchTerm, setSearchTerm] = useState("");
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>("all");
  const [regionFilter, setRegionFilter] = useState("");

  const { data: services = [], isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = serviceTypeFilter === "all" || service.serviceType === serviceTypeFilter;
    const matchesRegion = !regionFilter || service.region.toLowerCase().includes(regionFilter.toLowerCase());
    
    return matchesSearch && matchesType && matchesRegion && service.status === "approved";
  });

  const getServiceTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      installation: "Installation",
      maintenance: "Maintenance",
      consulting: "Consulting",
      audit: "Audit",
      autre: "Autre"
    };
    return labels[type] || type;
  };

  const getServiceTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      installation: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500",
      maintenance: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-500",
      consulting: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500",
      audit: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-500",
      autre: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-500"
    };
    return colors[type] || colors.autre;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Marketplace Services
        </h1>
        <p className="text-muted-foreground text-lg">
          Trouvez des prestataires de services qualifiés en énergie renouvelable
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 p-6 bg-muted/30 rounded-xl space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>

          <Select value={serviceTypeFilter} onValueChange={setServiceTypeFilter}>
            <SelectTrigger data-testid="select-service-type">
              <SelectValue placeholder="Type de service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="installation">Installation</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="consulting">Consulting</SelectItem>
              <SelectItem value="audit">Audit</SelectItem>
              <SelectItem value="autre">Autre</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Région..."
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="pl-10"
              data-testid="input-region"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground" data-testid="text-results-count">
          {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} trouvé{filteredServices.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Services Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="h-3 bg-muted rounded w-full mb-2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredServices.length === 0 ? (
        <Card className="p-12 text-center">
          <Briefcase className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Aucun service trouvé</h3>
          <p className="text-muted-foreground">
            Essayez de modifier vos critères de recherche
          </p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <Card key={service.id} className="group hover-elevate active-elevate-2 transition-all" data-testid={`card-service-${service.id}`}>
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg line-clamp-1 mb-2" data-testid={`text-service-title-${service.id}`}>
                      {service.title}
                    </h3>
                    <Badge className={`${getServiceTypeColor(service.serviceType)} w-fit`}>
                      {getServiceTypeLabel(service.serviceType)}
                    </Badge>
                  </div>
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{service.region}</span>
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <Button className="w-full" asChild data-testid={`button-view-${service.id}`}>
                  <Link href={`/services/${service.id}`}>
                    <a>Demander un devis</a>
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

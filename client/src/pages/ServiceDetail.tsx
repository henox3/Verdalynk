import { useRoute, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  ArrowLeft, 
  MapPin, 
  Briefcase,
  Heart,
  Eye,
  User,
  FileText
} from "lucide-react";
import { useState } from "react";
import type { Service } from "@shared/schema";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:id");
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [message, setMessage] = useState("");

  const { data: service, isLoading } = useQuery<Service>({
    queryKey: ["/api/services", params?.id],
    enabled: !!params?.id,
  });

  const quoteMutation = useMutation({
    mutationFn: async () => {
      if (!service || !message.trim()) return;
      await apiRequest("POST", "/api/quotes", {
        serviceId: service.id,
        message: message.trim(),
      });
    },
    onSuccess: () => {
      toast({
        title: "Demande envoyée",
        description: "Votre demande de devis a été envoyée au prestataire",
      });
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Non autorisé",
          description: "Veuillez vous connecter pour demander un devis",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible d'envoyer la demande",
        variant: "destructive",
      });
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: async () => {
      if (!service) return;
      await apiRequest("POST", "/api/favorites", {
        serviceId: service.id,
      });
    },
    onSuccess: () => {
      toast({
        title: "Ajouté aux favoris",
        description: "Le service a été ajouté à vos favoris",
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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="p-12 text-center">
          <Briefcase className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Service non trouvé</h3>
          <Button asChild className="mt-4">
            <Link href="/services">
              <a>Retour aux services</a>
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
        <Link href="/services">
          <a className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retour aux services
          </a>
        </Link>
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Service Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <Badge className="mb-4">{getServiceTypeLabel(service.serviceType)}</Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-service-title">
              {service.title}
            </h1>
            <p className="text-muted-foreground text-lg">
              {service.description}
            </p>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{service.region}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              <span>{service.views} vues</span>
            </div>
          </div>

          {/* Provider Info */}
          <Card className="p-6">
            <h2 className="font-display text-2xl font-bold mb-4">
              Informations prestataire
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium">Prestataire vérifié</p>
                <p className="text-sm text-muted-foreground">
                  Expert en {getServiceTypeLabel(service.serviceType)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quote Request Form */}
        <div className="lg:col-span-1">
          {isAuthenticated && user?.role === "client" ? (
            <Card className="p-6 space-y-4 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">Demander un devis</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Votre message</label>
                <Textarea
                  placeholder="Décrivez votre projet et vos besoins..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  data-testid="textarea-quote-message"
                />
              </div>
              
              <div className="flex gap-3">
                <Button 
                  className="flex-1" 
                  onClick={() => quoteMutation.mutate()}
                  disabled={quoteMutation.isPending || !message.trim()}
                  data-testid="button-request-quote"
                >
                  {quoteMutation.isPending ? "Envoi..." : "Envoyer la demande"}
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
          ) : !isAuthenticated ? (
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">Demander un devis</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Connectez-vous pour demander un devis à ce prestataire
              </p>
              <Button asChild className="w-full" data-testid="button-login">
                <a href="/api/login">Se connecter</a>
              </Button>
            </Card>
          ) : (
            <Card className="p-6 sticky top-24">
              <p className="text-muted-foreground">
                Seuls les clients peuvent demander des devis
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

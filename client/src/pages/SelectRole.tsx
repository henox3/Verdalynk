import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Package, Briefcase, ShoppingBag } from "lucide-react";

export default function SelectRole() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const { toast } = useToast();

  const updateRoleMutation = useMutation({
    mutationFn: async (role: string) => {
      await apiRequest("PUT", "/api/user/role", { role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      window.location.href = "/";
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour votre rôle",
        variant: "destructive",
      });
    },
  });

  const roles = [
    {
      id: "client",
      title: "Client",
      description: "Je recherche des produits et services d'énergie renouvelable pour mon entreprise",
      icon: ShoppingBag,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "fournisseur",
      title: "Fournisseur",
      description: "Je propose des produits d'énergie renouvelable (panneaux solaires, éoliennes, etc.)",
      icon: Package,
      color: "from-green-500 to-green-600",
    },
    {
      id: "prestataire",
      title: "Prestataire de services",
      description: "J'offre des services d'installation, maintenance, consulting ou audit",
      icon: Briefcase,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Sélectionnez votre rôle
          </h1>
          <p className="text-muted-foreground text-lg">
            Choisissez le type de compte qui correspond à votre activité
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            
            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all hover-elevate ${
                  isSelected ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedRole(role.id)}
                data-testid={`card-role-${role.id}`}
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className={`h-20 w-20 mx-auto rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">{role.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {role.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div
                      className={`h-5 w-5 mx-auto rounded-full border-2 ${
                        isSelected
                          ? "border-primary bg-primary"
                          : "border-muted-foreground"
                      } flex items-center justify-center`}
                    >
                      {isSelected && (
                        <div className="h-2 w-2 bg-white rounded-full" />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            disabled={!selectedRole || updateRoleMutation.isPending}
            onClick={() => selectedRole && updateRoleMutation.mutate(selectedRole)}
            data-testid="button-confirm-role"
          >
            {updateRoleMutation.isPending ? "Confirmation..." : "Confirmer mon rôle"}
          </Button>
        </div>
      </div>
    </div>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sun, 
  Wind, 
  Droplet, 
  Leaf, 
  Package, 
  Briefcase, 
  Shield, 
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export default function Landing() {
  const categories = [
    { 
      icon: Sun, 
      name: "Solaire", 
      description: "Panneaux, batteries, onduleurs",
      color: "text-yellow-600 dark:text-yellow-500" 
    },
    { 
      icon: Wind, 
      name: "Éolien", 
      description: "Turbines et équipements",
      color: "text-blue-600 dark:text-blue-500" 
    },
    { 
      icon: Droplet, 
      name: "Hydro", 
      description: "Solutions hydroélectriques",
      color: "text-cyan-600 dark:text-cyan-500" 
    },
    { 
      icon: Leaf, 
      name: "Biomasse", 
      description: "Systèmes de conversion",
      color: "text-green-600 dark:text-green-500" 
    },
  ];

  const stats = [
    { value: "500+", label: "Fournisseurs vérifiés" },
    { value: "2000+", label: "Produits disponibles" },
    { value: "300+", label: "Services professionnels" },
    { value: "5000+", label: "Clients satisfaits" },
  ];

  const features = [
    {
      icon: Shield,
      title: "Fournisseurs vérifiés",
      description: "Tous nos fournisseurs sont soigneusement vérifiés pour garantir la qualité"
    },
    {
      icon: TrendingUp,
      title: "Prix compétitifs",
      description: "Comparez les offres et trouvez les meilleures solutions pour votre budget"
    },
    {
      icon: Users,
      title: "Support expert",
      description: "Notre équipe d'experts vous accompagne dans vos projets énergétiques"
    }
  ];

  const testimonials = [
    {
      quote: "Verdalynk nous a permis de trouver les meilleurs équipements solaires pour notre entreprise. Un gain de temps considérable!",
      author: "Marie Dubois",
      company: "EcoTech Solutions",
      role: "Directrice Technique"
    },
    {
      quote: "La plateforme facilite vraiment la mise en relation avec des prestataires qualifiés. Excellent service!",
      author: "Jean Martin",
      company: "GreenCorp",
      role: "Chef de Projet"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container relative mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="w-fit" data-testid="badge-new">
                🌱 Marketplace B2B Énergie Renouvelable
              </Badge>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Connectez. Échangez.{" "}
                <span className="text-primary">Alimentez un avenir durable</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                La plateforme B2B de référence pour connecter fournisseurs de produits d'énergie verte 
                et prestataires de services avec les entreprises en quête de solutions énergétiques durables.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild data-testid="button-explore-products">
                  <Link href="/products">
                    <a className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Explorer les produits
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild data-testid="button-find-services">
                  <Link href="/services">
                    <a className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Trouver des services
                    </a>
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Sun className="h-32 w-32 text-primary mx-auto" />
                  <p className="text-lg font-medium">Énergie Durable</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Nos catégories d'énergie
            </h2>
            <p className="text-muted-foreground text-lg">
              Découvrez notre gamme complète de solutions énergétiques renouvelables
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2 transition-all cursor-pointer" data-testid={`card-category-${index}`}>
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ${category.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="font-display text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-muted-foreground text-lg">
              Trois étapes simples pour accéder aux meilleures solutions énergétiques
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="relative text-center space-y-4" data-testid="step-1">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-xl">Inscrivez-vous</h3>
              <p className="text-muted-foreground">
                Créez votre compte en choisissant votre rôle : Client, Fournisseur ou Prestataire
              </p>
            </div>

            <div className="relative text-center space-y-4" data-testid="step-2">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-xl">Explorez & Comparez</h3>
              <p className="text-muted-foreground">
                Parcourez notre catalogue de produits et services avec des filtres avancés
              </p>
            </div>

            <div className="relative text-center space-y-4" data-testid="step-3">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-xl">Connectez-vous</h3>
              <p className="text-muted-foreground">
                Contactez directement les fournisseurs ou demandez des devis aux prestataires
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} data-testid={`feature-${index}`}>
                  <CardContent className="p-6 space-y-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-xl">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-muted-foreground text-lg">
              Découvrez les retours d'expérience de nos utilisateurs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} data-testid={`testimonial-${index}`}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-1">
                    {[...Array(5)].map((_, i) => (
                      <CheckCircle2 key={i} className="h-5 w-5 text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} - {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-accent">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            Rejoignez Verdalynk aujourd'hui
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Que vous soyez client, fournisseur ou prestataire, notre plateforme vous connecte 
            avec les meilleurs acteurs de l'énergie renouvelable
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild data-testid="button-register-client">
              <a href="/api/login" className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                S'inscrire en tant que Client
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild data-testid="button-register-supplier">
              <a href="/api/login">
                Devenir Fournisseur / Prestataire
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

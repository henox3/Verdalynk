import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Eye, 
  Users, 
  Award,
  Leaf,
  Globe,
  TrendingUp
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: "Durabilité",
      description: "Promouvoir les solutions énergétiques respectueuses de l'environnement"
    },
    {
      icon: Globe,
      title: "Accessibilité",
      description: "Rendre l'énergie verte accessible à tous les acteurs du marché"
    },
    {
      icon: Award,
      title: "Qualité",
      description: "Garantir l'excellence de nos fournisseurs et prestataires"
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Adopter les dernières technologies pour un avenir durable"
    }
  ];

  const team = [
    {
      name: "Sophie Martin",
      role: "CEO & Fondatrice",
      description: "15 ans d'expérience dans l'énergie renouvelable"
    },
    {
      name: "Pierre Dubois",
      role: "CTO",
      description: "Expert en plateformes B2B et marketplace"
    },
    {
      name: "Marie Laurent",
      role: "Directrice Commerciale",
      description: "Spécialiste en développement commercial durable"
    },
    {
      name: "Thomas Bernard",
      role: "Responsable Qualité",
      description: "Garant de la vérification de nos partenaires"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">À propos de Verdalynk</Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Notre mission : Connecter le monde de l'énergie verte
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Verdalynk est la plateforme B2B de référence qui facilite la mise en relation entre 
            fournisseurs de produits d'énergie renouvelable, prestataires de services et entreprises 
            en quête de solutions durables.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold mb-4">Notre Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Faciliter la transition énergétique en créant un écosystème B2B transparent 
                  et efficace où les entreprises peuvent facilement trouver et comparer les 
                  meilleures solutions d'énergie renouvelable.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold mb-4">Notre Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Devenir la plateforme de référence mondiale pour l'énergie renouvelable B2B, 
                  en permettant à chaque entreprise d'accéder facilement aux technologies et 
                  services qui accéléreront leur transition vers un avenir durable.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Nos valeurs
            </h2>
            <p className="text-muted-foreground text-lg">
              Les principes qui guident notre action au quotidien
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Notre équipe
            </h2>
            <p className="text-muted-foreground text-lg">
              Des experts passionnés au service de la transition énergétique
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6 space-y-4">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-display text-4xl font-bold mb-2">2019</div>
              <div className="text-primary-foreground/80">Année de création</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Partenaires vérifiés</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold mb-2">5000+</div>
              <div className="text-primary-foreground/80">Clients satisfaits</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold mb-2">15+</div>
              <div className="text-primary-foreground/80">Pays couverts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-center">
              Notre histoire
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Fondée en 2019, Verdalynk est née d'un constat simple : la transition énergétique 
                nécessite une meilleure mise en relation entre les acteurs de l'énergie renouvelable. 
                Trop d'entreprises peinaient à identifier les bons fournisseurs et prestataires pour 
                leurs projets durables.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Notre équipe fondatrice, forte de son expérience dans l'énergie renouvelable et les 
                plateformes B2B, a créé Verdalynk pour simplifier ce processus. Aujourd'hui, nous 
                connectons des centaines de fournisseurs vérifiés avec des milliers d'entreprises 
                à travers l'Europe.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Notre engagement reste inchangé : faciliter l'accès à l'énergie verte pour tous, 
                tout en garantissant la qualité et la fiabilité de notre écosystème.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

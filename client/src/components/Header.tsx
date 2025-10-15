import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Package, Briefcase, User, LogOut, LayoutDashboard } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();

  const getRoleBadge = () => {
    if (!user?.role) return null;
    const roleLabels: Record<string, string> = {
      client: "Client",
      fournisseur: "Fournisseur",
      prestataire: "Prestataire",
      admin: "Admin",
    };
    return roleLabels[user.role] || user.role;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/">
            <a className="flex items-center gap-2 font-display text-xl font-bold text-primary hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2" data-testid="link-home">
              <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">V</span>
              </div>
              Verdalynk
            </a>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products">
              <a className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location === '/products' ? 'text-foreground' : 'text-muted-foreground'}`} data-testid="link-products">
                <Package className="h-4 w-4" />
                Produits
              </a>
            </Link>
            <Link href="/services">
              <a className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location === '/services' ? 'text-foreground' : 'text-muted-foreground'}`} data-testid="link-services">
                <Briefcase className="h-4 w-4" />
                Services
              </a>
            </Link>
            <Link href="/about">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/about' ? 'text-foreground' : 'text-muted-foreground'}`} data-testid="link-about">
                À propos
              </a>
            </Link>
            <Link href="/contact">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/contact' ? 'text-foreground' : 'text-muted-foreground'}`} data-testid="link-contact">
                Contact
              </a>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 hover-elevate active-elevate-2" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.profileImageUrl || undefined} className="object-cover" />
                    <AvatarFallback>
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-medium">{user.firstName} {user.lastName}</span>
                    {getRoleBadge() && (
                      <Badge variant="secondary" className="text-xs h-auto py-0 px-1">
                        {getRoleBadge()}
                      </Badge>
                    )}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">
                    <a className="flex items-center gap-2 w-full" data-testid="link-dashboard">
                      <LayoutDashboard className="h-4 w-4" />
                      Tableau de bord
                    </a>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <a className="flex items-center gap-2 w-full" data-testid="link-profile">
                      <User className="h-4 w-4" />
                      Mon profil
                    </a>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a href="/api/logout" className="flex items-center gap-2 w-full" data-testid="link-logout">
                    <LogOut className="h-4 w-4" />
                    Se déconnecter
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild data-testid="button-login">
              <a href="/api/login">Se connecter</a>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

import { useState } from "react";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="bg-background border-b border-border">
      {/* Top banner */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm">
        Free shipping on orders over $50 • 30-day returns
      </div>
      
      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="text-2xl font-bold text-foreground">
              The Look
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/new" data-testid="link-new">
              <span className="text-foreground hover:text-primary transition-colors">New</span>
            </Link>
            <Link href="/clothing" data-testid="link-clothing">
              <span className="text-foreground hover:text-primary transition-colors">Clothing</span>
            </Link>
            <Link href="/accessories" data-testid="link-accessories">
              <span className="text-foreground hover:text-primary transition-colors">Accessories</span>
            </Link>
            <Link href="/sale" data-testid="link-sale">
              <span className="text-foreground hover:text-primary transition-colors">Sale</span>
            </Link>
          </nav>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-10 pr-4"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile search */}
            <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-search">
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>

            {/* Mobile menu toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/new" data-testid="link-mobile-new">
                <span className="block py-2 text-foreground hover:text-primary transition-colors">New</span>
              </Link>
              <Link href="/clothing" data-testid="link-mobile-clothing">
                <span className="block py-2 text-foreground hover:text-primary transition-colors">Clothing</span>
              </Link>
              <Link href="/accessories" data-testid="link-mobile-accessories">
                <span className="block py-2 text-foreground hover:text-primary transition-colors">Accessories</span>
              </Link>
              <Link href="/sale" data-testid="link-mobile-sale">
                <span className="block py-2 text-foreground hover:text-primary transition-colors">Sale</span>
              </Link>
              <div className="pt-4">
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full"
                  data-testid="input-mobile-search"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
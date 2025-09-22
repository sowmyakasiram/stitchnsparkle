import { Menu, X, Scissors, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-pink-100 rounded-lg">
              <Scissors className="h-6 w-6 text-pink-600" />
            </div>
            <span className="text-xl text-primary">CraftHeart</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#gallery" className="text-foreground hover:text-pink-600 transition-colors">Gallery</a>
            <a href="#shop" className="text-foreground hover:text-pink-600 transition-colors">Shop</a>
            <a href="#classes" className="text-foreground hover:text-pink-600 transition-colors">Classes</a>
            <a href="#contact" className="text-foreground hover:text-pink-600 transition-colors">Contact</a>
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-border">
              <a href="#gallery" className="block px-3 py-2 text-foreground hover:text-pink-600 transition-colors">Gallery</a>
              <a href="#shop" className="block px-3 py-2 text-foreground hover:text-pink-600 transition-colors">Shop</a>
              <a href="#classes" className="block px-3 py-2 text-foreground hover:text-pink-600 transition-colors">Classes</a>
              <a href="#contact" className="block px-3 py-2 text-foreground hover:text-pink-600 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
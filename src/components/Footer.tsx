import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Stitch 'N' Sparkle</h3>
            <p className="text-muted-foreground mb-4">
              Creating beautiful handcrafted items with passion and precision. Join our community of craft enthusiasts and discover the joy of making.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>📞 +91-9003334275</p>
              <p>✉️ saridwaracreations@gmail.com</p>
              <p>📍 Mylapore, Chennai-600004</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#shop" className="hover:text-primary transition-colors">Shop</a></li>
              <li><a href="#classes" className="hover:text-primary transition-colors">Classes</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Bags</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Clothing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Decor</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Toys</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center space-x-1">
            <span>© 2024 Stitch 'N' Sparkle. Made with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>for craft lovers</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
import { Scissors, Heart, Facebook, Instagram, Share2, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-pink-600 rounded-lg">
                <Scissors className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl">CraftHeart</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your one-stop destination for all things crochet and punch needle. 
              We're passionate about helping you create beautiful handcrafted pieces.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#gallery" className="text-gray-300 hover:text-pink-400 transition-colors">Gallery</a></li>
              <li><a href="#shop" className="text-gray-300 hover:text-pink-400 transition-colors">Shop</a></li>
              <li><a href="#classes" className="text-gray-300 hover:text-pink-400 transition-colors">Classes</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-pink-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-lg mb-4">Shop Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">Cotton Yarn</a></li>
              <li><a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">Anchor Yarn</a></li>
              <li><a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">Crochet Hooks</a></li>
              <li><a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">Punch Needle Tools</a></li>
              <li><a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">Accessories</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 CraftHeart. All rights reserved.
          </p>
          <div className="flex items-center space-x-1 text-sm text-gray-400 mt-2 sm:mt-0">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-pink-500" />
            <span>for crafters everywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
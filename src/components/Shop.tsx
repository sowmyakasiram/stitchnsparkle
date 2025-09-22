import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ShoppingCart, Star, Package } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Premium Cotton Yarn",
    category: "Cotton Yarn",
    price: "$12.99",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1677043293161-6a3eafce0e8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB5YXJuJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTg1MjQ5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: true
  },
  {
    id: 2,
    name: "Anchor Embroidery Floss Set",
    category: "Anchor Yarn",
    price: "$24.99",
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1594491837273-3d7438f1d636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHlhcm4lMjBiYWxsc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: true
  },
  {
    id: 3,
    name: "Professional Crochet Hook Set",
    category: "Tools",
    price: "$34.99",
    rating: 4.7,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1630191631464-24a005b8cfda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwaG9va3MlMjB0b29sc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: true
  },
  {
    id: 4,
    name: "Punch Needle Tool Kit",
    category: "Tools",
    price: "$19.99",
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyb2NoZXQlMjBpdGVtc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: false
  },
  {
    id: 5,
    name: "Merino Wool Blend Yarn",
    category: "Premium Yarn",
    price: "$18.99",
    rating: 4.8,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1723719121605-5623e3a4f538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIweWFybiUyMGNyYWZ0aW5nfGVufDF8fHx8MTc1ODUyNDkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: true
  },
  {
    id: 6,
    name: "Craft Storage Organizer",
    category: "Accessories",
    price: "$29.99",
    rating: 4.5,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1723074832961-397744da2380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwc3R1ZGlvfGVufDF8fHx8MTc1ODUyNDkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    inStock: true
  }
];

const categories = ["All", "Cotton Yarn", "Anchor Yarn", "Tools", "Premium Yarn", "Accessories"];

export function Shop() {
  return (
    <section id="shop" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">Our Shop</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of premium yarns, tools, and accessories for all your crafting needs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="px-4 py-2 cursor-pointer hover:bg-pink-50 hover:border-pink-300 transition-colors"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-primary">
                    {product.category}
                  </Badge>
                </div>
                {!product.inStock && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="mb-2 text-primary">{product.name}</h3>
                
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xl text-primary">{product.price}</span>
                  <Button 
                    size="sm" 
                    disabled={!product.inStock}
                    className="bg-pink-600 hover:bg-pink-700 text-white disabled:opacity-50"
                  >
                    {product.inStock ? (
                      <>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </>
                    ) : (
                      <>
                        <Package className="h-4 w-4 mr-2" />
                        Notify Me
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
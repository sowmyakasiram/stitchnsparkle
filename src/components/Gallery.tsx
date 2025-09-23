import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Heart, Eye } from "lucide-react";
import { useState } from "react";

const galleryItems = [
  {
    id: 1,
    title: "Crochet Bag - Blue",
    category: "Bags",
    image: "/images/crochet bag-blue.jpeg",
    likes: 124
  },
  {
    id: 2,
    title: "Crochet Bag",
    category: "Bags",
    image: "/images/crochet bag.jpeg",
    likes: 89
  },
  {
    id: 3,
    title: "Crochet Bag - Main",
    category: "Bags",
    image: "/images/crochet-bag.jpeg",
    likes: 156
  },
  {
    id: 4,
    title: "Granny Square Bag",
    category: "Bags",
    image: "/images/Granny square bag.jpeg",
    likes: 203
  },
  {
    id: 5,
    title: "Crochet Pouch - Green",
    category: "Accessories",
    image: "/images/crochet pouch -green.jpeg",
    likes: 178
  },
  {
    id: 6,
    title: "Crochet Pouch - Red",
    category: "Accessories",
    image: "/images/crochet pouch-red color.jpeg",
    likes: 145
  },
  {
    id: 7,
    title: "Pencil Pouch",
    category: "Accessories",
    image: "/images/pencil pouch.jpeg",
    likes: 132
  },
  {
    id: 8,
    title: "Hairband Collection 1",
    category: "Accessories",
    image: "/images/hairband-1.jpeg",
    likes: 167
  },
  {
    id: 9,
    title: "Hairband Collection 2",
    category: "Accessories",
    image: "/images/hairband-2.jpeg",
    likes: 189
  },
  {
    id: 10,
    title: "Hairband Collection 3",
    category: "Accessories",
    image: "/images/hairband-3.jpeg",
    likes: 94
  },
  {
    id: 11,
    title: "Hairband Collection 4",
    category: "Accessories",
    image: "/images/hairband-4.jpeg",
    likes: 156
  },
  {
    id: 12,
    title: "Hairband Collection 5",
    category: "Accessories",
    image: "/images/hairband-5.jpeg",
    likes: 201
  },
  {
    id: 13,
    title: "Crochet Scarf",
    category: "Clothing",
    image: "/images/crochet scarf.jpeg",
    likes: 245
  },
  {
    id: 14,
    title: "Crochet Shawl - Blue",
    category: "Clothing",
    image: "/images/crochet shawl-blue.jpeg",
    likes: 134
  },
  {
    id: 15,
    title: "Crochet Shawl",
    category: "Clothing",
    image: "/images/crochet shawl.jpeg",
    likes: 165
  },
  {
    id: 16,
    title: "Set of Scarfs",
    category: "Clothing",
    image: "/images/set of scarfs.jpeg",
    likes: 187
  },
  {
    id: 17,
    title: "Wall Hanging",
    category: "Decor",
    image: "/images/wall hanging.jpeg",
    likes: 223
  },
  {
    id: 18,
    title: "Wind Spinner",
    category: "Decor",
    image: "/images/wind spinner.jpeg",
    likes: 198
  },
  {
    id: 19,
    title: "Amigurumi Minion",
    category: "Toys",
    image: "/images/Amigurumi minion.jpeg",
    likes: 275
  },
  {
    id: 20,
    title: "Special Creation 1",
    category: "Special",
    image: "/images/WhatsApp Image 2025-09-23 at 12.05.09 (1).jpeg",
    likes: 142
  },
  {
    id: 21,
    title: "Special Creation 2",
    category: "Special",
    image: "/images/WhatsApp Image 2025-09-23 at 12.05.15.jpeg",
    likes: 159
  }
];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const categories = ["All", "Bags", "Accessories", "Clothing", "Decor", "Toys", "Special"];
  
  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">Our Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of beautiful handcrafted items, each piece carefully designed and crafted with attention to detail.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="px-6 py-2"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-primary">
                    {item.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 rounded-full p-2">
                    <Eye className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="mb-2 text-primary">{item.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Handcrafted with care</span>
                  <div className="flex items-center space-x-1 text-pink-600">
                    <Heart className="h-4 w-4" />
                    <span className="text-sm">{item.likes}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
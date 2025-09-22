import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Heart, Eye } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Cozy Blanket Collection",
    category: "Crochet",
    image: "https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyb2NoZXQlMjBpdGVtc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 124
  },
  {
    id: 2,
    title: "Colorful Yarn Arrangement",
    category: "Materials",
    image: "https://images.unsplash.com/photo-1594491837273-3d7438f1d636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHlhcm4lMjBiYWxsc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 89
  },
  {
    id: 3,
    title: "Precision Tools",
    category: "Tools",
    image: "https://images.unsplash.com/photo-1630191631464-24a005b8cfda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwaG9va3MlMjB0b29sc3xlbnwxfHx8fDE3NTg1MjQ5MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 67
  },
  {
    id: 4,
    title: "Cotton Yarn Texture",
    category: "Materials",
    image: "https://images.unsplash.com/photo-1677043293161-6a3eafce0e8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB5YXJuJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTg1MjQ5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 156
  },
  {
    id: 6,
    title: "Detailed Craftsmanship",
    category: "Punch Needle",
    image: "https://images.unsplash.com/photo-1723719121605-5623e3a4f538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIweWFybiUyMGNyYWZ0aW5nfGVufDF8fHx8MTc1ODUyNDkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 98
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">Our Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of beautiful handcrafted items, materials, and behind-the-scenes moments from our creative process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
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
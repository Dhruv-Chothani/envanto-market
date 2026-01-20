import { useState } from 'react';
import { Star, Heart, Eye, ShoppingCart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const products = [
  {
    id: 1,
    title: 'Quantum Dashboard Pro',
    category: 'Dashboard',
    price: 59,
    originalPrice: 89,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    badge: 'Best Seller',
    badgeColor: 'from-primary to-neon-magenta',
  },
  {
    id: 2,
    title: 'Minimal Landing Kit',
    category: 'Landing Page',
    price: 39,
    rating: 4.8,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    badge: 'New',
    badgeColor: 'from-accent to-neon-blue',
  },
  {
    id: 3,
    title: 'Neon UI Components',
    category: 'UI Kit',
    price: 49,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Startup Theme Bundle',
    category: 'Theme',
    price: 79,
    originalPrice: 129,
    rating: 4.7,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    badge: 'Sale',
    badgeColor: 'from-neon-magenta to-destructive',
  },
  {
    id: 5,
    title: 'E-Commerce Template',
    category: 'Template',
    price: 69,
    rating: 4.8,
    reviews: 245,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
  },
  {
    id: 6,
    title: 'Analytics Dashboard',
    category: 'Dashboard',
    price: 55,
    rating: 4.9,
    reviews: 178,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    badge: 'Featured',
    badgeColor: 'from-neon-blue to-primary',
  },
];

const filters = ['All', 'Dashboards', 'Templates', 'UI Kits', 'Themes'];

export function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 font-display">Featured</span>
            <h2 className="text-4xl md:text-5xl font-bold font-display">
              POPULAR <span className="gradient-text">PRODUCTS</span>
            </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-500 border',
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground border-transparent shadow-glow'
                    : 'glass border-border/50 hover:border-primary/50 text-muted-foreground hover:text-foreground'
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group glass-card overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-700 hover:-translate-y-2"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                {/* Actions */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <Button className="flex-1 bg-white/90 text-background hover:bg-white backdrop-blur-sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button variant="ghost" size="icon" className="bg-white/90 text-background hover:bg-white hover:text-primary backdrop-blur-sm">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                {/* Badge */}
                {product.badge && (
                  <div className={cn(
                    'absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r text-white shadow-lg',
                    product.badgeColor
                  )}>
                    <div className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {product.badge}
                    </div>
                  </div>
                )}

                {/* Hover glow effect */}
                {hoveredId === product.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none" />
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-3 group-hover:text-primary transition-colors font-display">
                  {product.title}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold font-display">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button variant="subtle" size="sm" className="bg-primary/10 hover:bg-primary hover:text-primary-foreground border-0">
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>

              {/* Bottom gradient line */}
              <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-16">
          <Button variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10 hover:border-primary">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
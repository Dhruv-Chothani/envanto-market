import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Star, Heart, Eye, ShoppingCart, SlidersHorizontal, Grid3X3, LayoutList } from 'lucide-react';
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
  },
  {
    id: 7,
    title: 'Blog Theme Pro',
    category: 'Theme',
    price: 45,
    rating: 4.6,
    reviews: 134,
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
  },
  {
    id: 8,
    title: 'Mobile App UI Kit',
    category: 'UI Kit',
    price: 65,
    rating: 4.8,
    reviews: 267,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    badge: 'Popular',
  },
];

const categories = ['All', 'Dashboards', 'Templates', 'UI Kits', 'Themes', 'Landing Pages'];
const sortOptions = ['Newest', 'Popular', 'Price: Low to High', 'Price: High to Low', 'Best Rated'];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">All Products</h1>
            <p className="text-muted-foreground">
              Discover our complete collection of premium digital products
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 flex-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300',
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border hover:border-primary/30 text-muted-foreground hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort & View */}
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-4 rounded-xl bg-card border border-border text-sm font-medium focus:outline-none focus:border-primary"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>

              <div className="flex items-center gap-1 p-1 bg-card border border-border rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                  )}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Showing {products.length} products
          </p>

          {/* Products Grid */}
          <div className={cn(
            'grid gap-6',
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          )}>
            {products.map((product) => (
              <div
                key={product.id}
                className={cn(
                  'group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover-lift',
                  viewMode === 'list' && 'flex'
                )}
              >
                {/* Image */}
                <div className={cn(
                  'relative overflow-hidden',
                  viewMode === 'grid' ? 'aspect-[3/2]' : 'w-64 flex-shrink-0'
                )}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Actions */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Button variant="glass" size="sm" className="flex-1 bg-white/90 text-foreground hover:bg-white">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="glass" size="icon" className="bg-white/90 text-foreground hover:bg-white">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Badge */}
                  {product.badge && (
                    <div className={cn(
                      'absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-semibold',
                      product.badge === 'Best Seller' && 'bg-primary text-primary-foreground',
                      product.badge === 'New' && 'bg-accent text-accent-foreground',
                      product.badge === 'Sale' && 'bg-destructive text-destructive-foreground',
                      product.badge === 'Featured' && 'bg-foreground text-background',
                      product.badge === 'Popular' && 'bg-amber-500 text-white'
                    )}>
                      {product.badge}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={cn('p-5', viewMode === 'list' && 'flex-1 flex flex-col justify-center')}>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold mt-1 mb-2 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button variant="subtle" size="sm">
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Products
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

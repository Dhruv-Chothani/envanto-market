import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, ExternalLink, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const bestSellers = [
  {
    id: 1,
    title: 'Astro Admin Dashboard',
    category: 'Dashboard',
    price: 79,
    sales: 1250,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop',
  },
  {
    id: 2,
    title: 'SaaS Landing Template',
    category: 'Landing Page',
    price: 49,
    sales: 980,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop',
  },
  {
    id: 3,
    title: 'Velocity UI Kit',
    category: 'UI Kit',
    price: 65,
    sales: 870,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&h=350&fit=crop',
  },
  {
    id: 4,
    title: 'Portfolio Theme Pro',
    category: 'Theme',
    price: 39,
    sales: 750,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=350&fit=crop',
  },
  {
    id: 5,
    title: 'Commerce Builder Kit',
    category: 'Template',
    price: 89,
    sales: 680,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=350&fit=crop',
  },
  {
    id: 6,
    title: 'Mobile App UI Kit',
    category: 'UI Kit',
    price: 55,
    sales: 620,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=350&fit=crop',
  },
];

export function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 420;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 font-display">
              <Crown className="w-4 h-4" />
              Top Rated
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display">
              BEST <span className="gradient-text">SELLERS</span>
            </h2>
          </div>
          
          {/* Navigation */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/10"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bestSellers.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[380px] group snap-start"
            >
              <div className="relative rounded-2xl overflow-hidden mb-5 glass-card">
                {/* Image */}
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full aspect-[4/3] object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Rank Badge */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-neon-magenta flex items-center justify-center shadow-glow">
                    <span className="text-white font-bold font-display">#{index + 1}</span>
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  
                  {/* Bottom Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-white">{product.rating}</span>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-sm text-white/80">
                        {product.sales.toLocaleString()} sales
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                {product.category}
              </span>
              <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-primary transition-colors font-display">
                {product.title}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold font-display">${product.price}</span>
                <Button variant="ghost" size="sm" className="group/btn hover:bg-primary/10 hover:text-primary">
                  <ExternalLink className="w-4 h-4 mr-2 transition-transform group-hover/btn:scale-110" />
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-neon-magenta/20 to-accent/20" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[150px] animate-float" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/30 rounded-full blur-[120px] animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-neon-magenta/20 rounded-full blur-[100px] animate-pulse-glow" />
      
      {/* Cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-20" />
      
      {/* Animated lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-primary/30 mb-10 group cursor-pointer hover:border-primary/50 transition-all">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold gradient-text">Limited Time Offer — 50% Off Premium</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-8 font-display leading-tight">
            <span className="block">READY TO BUILD</span>
            <span className="block gradient-text text-glow mt-2">SOMETHING AMAZING?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of creators and businesses using our premium products to ship faster and look stunning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="xl" 
              className="bg-gradient-to-r from-primary via-neon-magenta to-accent text-white font-bold group shadow-glow hover:shadow-glow-magenta transition-all duration-500 animate-gradient"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Exploring
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="border-primary/50 hover:bg-primary/10 hover:border-primary backdrop-blur-sm"
            >
              View Pricing
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '50K+', label: 'Downloads' },
              { value: '10K+', label: 'Customers' },
              { value: '4.9★', label: 'Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-display gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
import { ArrowRight, Play, Star, Download, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: Download, value: '50K+', label: 'Downloads', color: 'from-primary to-neon-magenta' },
  { icon: Star, value: '4.9', label: 'Rating', color: 'from-neon-magenta to-accent' },
  { icon: Users, value: '10K+', label: 'Customers', color: 'from-accent to-neon-blue' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 mesh-gradient" />
      
      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-magenta/10 rounded-full blur-[150px] animate-pulse-glow" />
      
      {/* Animated Circles */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-primary/20 rounded-full animate-rotate opacity-30" />
      <div className="absolute bottom-20 left-20 w-48 h-48 border border-accent/20 rounded-full animate-rotate opacity-20" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
      
      {/* Scan Line Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-primary/30 mb-10 animate-fade-in group cursor-pointer hover:border-primary/50 transition-colors">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Introducing Nexus 2.0 — Next Gen Marketplace
            </span>
            <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-slide-up font-display" style={{ animationDelay: '0.1s' }}>
            <span className="block text-foreground">PREMIUM</span>
            <span className="block gradient-text text-glow mt-2">DIGITAL ASSETS</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Discover the next generation of 
            <span className="text-foreground font-medium"> themes, templates, UI kits </span>
            and digital products. Crafted for creators who demand excellence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="xl" className="group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Browse Products
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>
            <Button variant="glass" size="xl" className="group border-primary/30 hover:border-primary/50">
              <Play className="w-5 h-5 text-primary" />
              <span>Watch Demo</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {stats.map((stat) => (
              <div key={stat.label} className="group flex items-center gap-4 px-6 py-4 rounded-2xl glass border border-transparent hover:border-primary/30 transition-all duration-500 cursor-pointer">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-3xl font-bold text-foreground font-display">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
      
      {/* Corner Decorations */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-accent/20 to-transparent blur-3xl" />
    </section>
  );
}
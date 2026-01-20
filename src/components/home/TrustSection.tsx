import { Shield, Zap, HeadphonesIcon, RefreshCw, Award, Clock } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your transactions are protected with enterprise-grade security and encryption.',
    gradient: 'from-primary to-neon-magenta',
  },
  {
    icon: Zap,
    title: 'Instant Downloads',
    description: 'Get immediate access to your purchased products after payment confirmation.',
    gradient: 'from-neon-magenta to-accent',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our dedicated support team is always ready to help you with any questions.',
    gradient: 'from-accent to-neon-blue',
  },
  {
    icon: RefreshCw,
    title: 'Free Updates',
    description: 'Receive lifetime updates for all products you purchase at no extra cost.',
    gradient: 'from-neon-blue to-primary',
  },
  {
    icon: Award,
    title: 'Quality Assured',
    description: 'Every product is reviewed and tested to meet our high quality standards.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Clock,
    title: 'Regular Releases',
    description: 'New premium products are added weekly to keep your projects fresh.',
    gradient: 'from-neon-magenta to-neon-blue',
  },
];

export function TrustSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[200px] rounded-full" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 font-display">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display">
            BUILT FOR <span className="gradient-text">EXCELLENCE</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We're committed to providing the best experience for creators and businesses worldwide
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative glass-card p-8 border border-border/50 hover:border-primary/50 transition-all duration-700"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700 rounded-2xl`} />
              
              {/* Icon */}
              <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-[1px] mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center group-hover:bg-card/80 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 font-display group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Corner glow */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${feature.gradient} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700`} />
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 pt-16 border-t border-border/50">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { icon: Shield, label: 'SSL Secured', gradient: 'from-primary to-neon-magenta' },
              { icon: Award, label: 'Trusted by 10K+', gradient: 'from-neon-magenta to-accent' },
              { icon: RefreshCw, label: '30-Day Refunds', gradient: 'from-accent to-neon-blue' },
            ].map((badge) => (
              <div key={badge.label} className="group flex items-center gap-3 px-6 py-3 rounded-full glass border border-border/50 hover:border-primary/50 transition-all cursor-pointer">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${badge.gradient} p-[1px]`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <badge.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <span className="font-semibold">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
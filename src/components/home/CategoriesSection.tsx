import { Link } from 'react-router-dom';
import { Palette, Layout, Layers, BarChart3, Smartphone, Code, ArrowUpRight } from 'lucide-react';

const categories = [
  {
    icon: Palette,
    title: 'Themes',
    description: 'Beautiful website themes for any platform',
    count: 234,
    gradient: 'from-primary via-neon-magenta to-primary',
    glow: 'group-hover:shadow-glow',
    href: '/categories/themes',
  },
  {
    icon: Layout,
    title: 'Templates',
    description: 'Ready-to-use page templates & layouts',
    count: 189,
    gradient: 'from-neon-magenta via-accent to-neon-magenta',
    glow: 'group-hover:shadow-glow-magenta',
    href: '/categories/templates',
  },
  {
    icon: Layers,
    title: 'UI Kits',
    description: 'Complete design systems & components',
    count: 156,
    gradient: 'from-accent via-neon-blue to-accent',
    glow: 'group-hover:shadow-glow-cyan',
    href: '/categories/ui-kits',
  },
  {
    icon: BarChart3,
    title: 'Dashboards',
    description: 'Admin panels & analytics dashboards',
    count: 98,
    gradient: 'from-neon-blue via-primary to-neon-blue',
    glow: 'group-hover:shadow-glow',
    href: '/categories/dashboards',
  },
  {
    icon: Smartphone,
    title: 'Landing Pages',
    description: 'High-converting landing page designs',
    count: 145,
    gradient: 'from-primary via-accent to-primary',
    glow: 'group-hover:shadow-glow-cyan',
    href: '/categories/landing-pages',
  },
  {
    icon: Code,
    title: 'Code Assets',
    description: 'Snippets, plugins & development tools',
    count: 87,
    gradient: 'from-neon-magenta via-primary to-neon-magenta',
    glow: 'group-hover:shadow-glow-magenta',
    href: '/categories/code-assets',
  },
];

export function CategoriesSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 font-display">Categories</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display">
            BROWSE BY <span className="gradient-text">CATEGORY</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our curated collection of premium digital products organized by category
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              to={category.href}
              className={`group relative glass-card p-8 border border-border/50 hover:border-primary/50 transition-all duration-700 ${category.glow}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700 rounded-2xl`} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} p-[1px] mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                    <category.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2 font-display group-hover:text-primary transition-colors">
                  {category.title}
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500 text-primary" />
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent font-semibold text-sm`}>
                  <span className="text-primary">{category.count} products</span>
                </div>
              </div>

              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${category.gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
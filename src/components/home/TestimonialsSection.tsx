import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Product Designer',
    company: 'Spotify',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    content: 'The quality of templates here is unmatched. I\'ve saved countless hours using their dashboard kits for client projects. Highly recommended!',
    gradient: 'from-primary to-neon-magenta',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Full Stack Developer',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    content: 'Best marketplace for premium themes. The code quality is exceptional and the support team is incredibly responsive.',
    gradient: 'from-neon-magenta to-accent',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Startup Founder',
    company: 'TechFlow',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    content: 'We launched our SaaS product in half the time thanks to their UI kits. The design system is so well thought out.',
    gradient: 'from-accent to-neon-blue',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 font-display">Testimonials</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display">
            LOVED BY <span className="gradient-text">THOUSANDS</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            See what our customers have to say about their experience with NexusMarket
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative glass-card p-8 border border-border/50 hover:border-primary/50 transition-all duration-700"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700 rounded-2xl`} />
              
              {/* Quote Icon */}
              <div className={`absolute top-8 right-8 w-12 h-12 rounded-xl bg-gradient-to-br ${testimonial.gradient} p-[1px] opacity-20 group-hover:opacity-40 transition-opacity`}>
                <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                  <Quote className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/90 leading-relaxed mb-8 text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${testimonial.gradient} p-[2px]`}>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full rounded-[10px] object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold font-display">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at <span className="text-primary">{testimonial.company}</span>
                  </p>
                </div>
              </div>

              {/* Bottom line */}
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${testimonial.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
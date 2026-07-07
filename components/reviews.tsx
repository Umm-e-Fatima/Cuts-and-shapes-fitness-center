import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'Clean, well-kept, and the trainers are genuinely motivated. As a woman, I found it a really safe space to train in.',
    author: 'Sheza Khan',
  },
  {
    quote: 'Advanced machines and equipment, and the pricing stays reasonable — great value for what you get.',
    author: 'Tasadduq Hanif',
    subtitle: 'Local Guide',
  },
  {
    quote: 'Suited for entry-level and basic training — a good place to start your fitness journey.',
    author: 'Member Review',
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rating Banner */}
        <div className="mb-16 bg-card border border-border rounded-[2px] p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
          </div>
          <p className="text-4xl font-bold mb-2">4.3 / 5</p>
          <p className="text-foreground/70">From 85 Google Reviews</p>
        </div>

        {/* Section Header */}
        <div className="mb-12">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-4">What Our Members Say</p>
          <h2 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Real Stories
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-card border border-border rounded-[2px] p-8 flex flex-col gap-4 hover:border-accent/50 transition-colors">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="pt-4 border-t border-border">
                <p className="font-bold text-accent">{testimonial.author}</p>
                {testimonial.subtitle && (
                  <p className="text-sm text-muted-foreground">{testimonial.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

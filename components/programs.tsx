import { Dumbbell, Users, Zap, Flame } from 'lucide-react'

const programs = [
  {
    title: 'Strength',
    description: 'Build muscle and power with progressive resistance training. Our strength program is designed for all levels.',
    icon: Dumbbell,
    featured: false,
  },
  {
    title: 'Group Classes',
    description: 'High-energy classes designed to keep you motivated and engaged. From HIIT to cardio boxing, we have it all.',
    icon: Users,
    featured: false,
  },
  {
    title: 'Personal Training',
    description: 'One-on-one guidance from certified trainers. Get a customized plan tailored to your specific goals.',
    icon: Zap,
    featured: true,
  },
  {
    title: 'Cardio & Functional',
    description: 'Improve endurance and functional fitness. State-of-the-art equipment and expert programming.',
    icon: Flame,
    featured: false,
  },
]

export function Programs() {
  return (
    <section id="programs" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-4">Our Programs</p>
          <h2 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Choose Your Path
          </h2>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program) => {
            const Icon = program.icon
            return (
              <div
                key={program.title}
                className={`rounded-[2px] p-8 border transition-all duration-300 hover:scale-105 ${
                  program.featured
                    ? 'bg-accent border-accent col-span-1 md:col-span-2'
                    : 'bg-card border-border hover:border-accent/50'
                }`}
              >
                <div className={`flex items-start justify-between mb-4`}>
                  <div className={`rounded-[2px] p-3 ${program.featured ? 'bg-background/20' : 'bg-accent/10'}`}>
                    <Icon className={`w-6 h-6 ${program.featured ? 'text-background' : 'text-accent'}`} />
                  </div>
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${program.featured ? 'text-background' : 'text-foreground'}`}>
                  {program.title}
                </h3>
                <p className={`${program.featured ? 'text-background/90' : 'text-foreground/70'}`}>
                  {program.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

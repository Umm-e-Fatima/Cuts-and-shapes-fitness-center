import Image from 'next/image'
import { Check } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 md:h-full min-h-[400px] rounded-[2px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=800&fit=crop"
              alt="Modern gym equipment and facilities"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-accent font-bold uppercase tracking-wider text-sm mb-2">About Us</p>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Built For
                <br />
                Everyone
              </h2>
            </div>

            {/* Value points */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-[2px] bg-accent">
                    <Check className="h-5 w-5 text-background" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Advanced Equipment</h3>
                  <p className="text-foreground/70">Modern, well-maintained machines and equipment. Everything is kept clean and regularly serviced for your safety and comfort.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-[2px] bg-accent">
                    <Check className="h-5 w-5 text-background" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Safe & Welcoming</h3>
                  <p className="text-foreground/70">A genuinely safe and welcoming environment for everyone. Our members consistently mention how comfortable they feel training here, especially women.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-[2px] bg-accent">
                    <Check className="h-5 w-5 text-background" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Expert Trainers</h3>
                  <p className="text-foreground/70">Ambitious, motivated trainers at reasonable prices. We believe great fitness shouldn&apos;t break the bank.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

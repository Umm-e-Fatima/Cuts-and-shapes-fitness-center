import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Programs } from '@/components/programs'
import { Reviews } from '@/components/reviews'
import { MapSection } from '@/components/map-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Reviews />
      <MapSection />
      <CTASection />
      <Footer />
    </main>
  )
}

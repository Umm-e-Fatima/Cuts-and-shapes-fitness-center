import { buttonVariants } from '@/components/ui/button'
import Link from 'next/link'
import { MessageCircle, MapPin } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-5xl md:text-6xl font-bold mb-6 text-background"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Your first session
          <br />
          is free.
        </h2>

        <p className="text-lg text-background/90 mb-12 max-w-2xl mx-auto">
          No commitments. No questions. Just come in and experience the Cuts &
          Shapes difference.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* WhatsApp Button */}
          <Link
            href="https://wa.me/923004217005"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: 'lg',
              className:
                'bg-background hover:bg-background/90 text-accent font-bold text-base flex items-center gap-2',
            })}
          >
            <MessageCircle className="w-5 h-5" />
            Message on WhatsApp
          </Link>

          {/* Google Maps Button */}
          <Link
            href="https://www.google.com/maps/dir/?api=1&destination=Cuts+%26+Shapes+Fitness+Center%2C+G9XP%2BRJ5%2C+Zarrar+Shaheed+Rd%2C+Lahore"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: 'outline',
              size: 'lg',
              className:
                'border-background text-background hover:bg-background/10 font-bold text-base flex items-center gap-2',
            })}
          >
            <MapPin className="w-5 h-5" />
            Get Directions
          </Link>
        </div>
      </div>
    </section>
  )
}
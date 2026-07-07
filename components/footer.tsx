import Link from 'next/link'
import Image from 'next/image'
import { Heart, Share2, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-full p-1">
                <Image
                  src="/logo.png"
                  alt="Cuts & Shapes Fitness Center"
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              </div>
              <span className="text-lg font-bold tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
                CUTS & SHAPES
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Dominate humbly.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <div className="space-y-2">
              <a href="#programs" className="block text-sm text-muted-foreground hover:text-accent transition-colors">Programs</a>
              <a href="#about" className="block text-sm text-muted-foreground hover:text-accent transition-colors">About</a>
              <a href="#reviews" className="block text-sm text-muted-foreground hover:text-accent transition-colors">Reviews</a>
              <a href="#visit" className="block text-sm text-muted-foreground hover:text-accent transition-colors">Visit</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="https://wa.me/923004217005" className="block hover:text-accent transition-colors">WhatsApp</a>
              <a href="https://www.facebook.com/CutsAndShapesFitnessCenter/" className="block hover:text-accent transition-colors">Facebook</a>
            </div>
          </div>

          {/* Hours & Location */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Hours & Location</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Open Daily</p>
              <p>Closes 1AM</p>
              <p className="pt-2 border-t border-border mt-2">
                G9XP+RJ5, Zarrar Shaheed Rd, Lahore
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Cuts & Shapes Fitness Center. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="https://wa.me/923004217005" className="text-muted-foreground hover:text-accent transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/CutsAndShapesFitnessCenter/" className="text-muted-foreground hover:text-accent transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
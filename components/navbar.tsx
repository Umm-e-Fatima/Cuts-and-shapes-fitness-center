import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-full p-1.5">
              <Image
                src="/logo.png"
                alt="Cuts & Shapes Fitness Center"
                width={36}
                height={36}
                className="rounded-full"
              />
            </div>
            <span className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
              CUTS & SHAPES
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#programs" className="text-foreground/80 hover:text-foreground transition-colors">
              Programs
            </a>
            <a href="#about" className="text-foreground/80 hover:text-foreground transition-colors">
              About
            </a>
            <a href="#reviews" className="text-foreground/80 hover:text-foreground transition-colors">
              Reviews
            </a>
            <a href="#visit" className="text-foreground/80 hover:text-foreground transition-colors">
              Visit
            </a>
          </div>
          <Link
            href="https://wa.me/923004217005"
            className={buttonVariants({ className: "bg-accent hover:bg-accent/90 text-background font-bold" })}
          >
            Join Now
          </Link>
        </div>
      </div>
    </nav>
  )
}
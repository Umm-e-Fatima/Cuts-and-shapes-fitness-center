import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex h-[90vh] items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop"
          alt="Modern gym facility"
          fill
          priority
          className="object-cover"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          {/* Eyebrow */}
          <div className="text-sm uppercase tracking-widest text-muted-foreground">
            Zarrar Shaheed Rd · Lahore
          </div>

          {/* Heading */}
          <h1
            className="max-w-3xl text-6xl font-bold leading-none md:text-7xl lg:text-8xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            DOMINATE
            <br />
            HUMBLY.
          </h1>

          {/* Description */}
          <p className="max-w-lg text-lg text-foreground/90">
            A welcoming space for everyone. Whether you&apos;re just starting or
            crushing your goals, our modern equipment and dedicated trainers are
            here for you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 pt-6 sm:flex-row">
            <Link
              href="https://wa.me/923004217005"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                size: "lg",
                className:
                  "bg-accent text-background font-bold text-base hover:bg-accent/90",
              })}
            >
              Book a Free Trial
            </Link>

            <Link
              href="#programs"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "border-foreground/30 text-foreground font-bold text-base hover:bg-foreground/10",
              })}
            >
              See Programs
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Stat Badges */}
      <div className="absolute bottom-12 right-12 z-20 hidden flex-col gap-4 md:flex">
        {/* Rating */}
        <div className="flex items-center gap-3 rounded-[2px] bg-accent px-6 py-4 transition-transform hover:scale-105">
          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 fill-background text-background" />
            <span className="text-lg font-bold text-background">4.3</span>
          </div>
          <div className="text-sm font-semibold text-background">
            85 Reviews
          </div>
        </div>

        {/* Hours */}
        <div className="rounded-[2px] border border-border bg-card px-6 py-4 transition-transform hover:scale-105">
          <div className="text-sm font-bold text-accent">Till 1AM</div>
          <div className="text-xs text-muted-foreground">Open Daily</div>
        </div>
      </div>
    </section>
  );
}
'use client'

export function MapSection() {
  return (
    <section id="visit" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-accent font-bold uppercase tracking-wider text-sm mb-4">Find Us</p>
          <h2 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Visit Us
          </h2>
        </div>

        <div className="rounded-[2px] overflow-hidden border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27200.6096644325!2d74.34849757431641!3d31.54952309999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905d510429173%3A0x32d78df2bcd5e610!2sCuts%20%26%20Shapes%20Fitness%20Center!5e0!3m2!1sen!2s!4v1783418411243!5m2!1sen!2s"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

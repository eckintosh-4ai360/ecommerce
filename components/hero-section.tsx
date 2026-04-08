import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center min-h-[500px]">
          {/* Content */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance leading-tight">
                Your Premium Online Marketplace
              </h1>
              <p className="text-lg text-muted-foreground sm:text-xl max-w-2xl text-balance">
                Discover thousands of quality products at unbeatable prices. Fast shipping, secure checkout, and exceptional customer service.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                  Shop Now
                </Button>
              </Link>
              <Link href="#featured">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Featured
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 pt-4 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-accent">100K+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">5000+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">24/7</p>
                <p className="text-sm text-muted-foreground">Support</p>
              </div>
            </div>
          </div>

          {/* Hero Video — floating card */}
          <div className="hidden md:flex items-center justify-center py-8">
            <div className="relative w-full max-w-[420px]">

              {/* Glow blob — pushed behind with negative z */}
              <div
                className="absolute inset-0 scale-110 rounded-3xl blur-3xl pointer-events-none -z-10"
                style={{ background: 'radial-gradient(ellipse at center, var(--color-primary) 0%, var(--color-accent) 60%, transparent 100%)', opacity: 0.15 }}
              ></div>

              {/* Decorative top-right chip */}
              <div className="absolute -top-4 -right-4 z-20 rounded-xl border border-accent/30 bg-card/80 px-3 py-1.5 backdrop-blur-md shadow-lg">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-accent">New Arrivals</p>
                <p className="text-sm font-bold text-foreground">+200 this week</p>
              </div>

              {/* Decorative bottom-left dot grid */}
              <div className="absolute -bottom-5 -left-5 z-20 grid grid-cols-3 gap-1.5 opacity-60">
                {[...Array(9)].map((_, i) => (
                  <span key={i} className="block w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                ))}
              </div>

              {/* Main video card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60 ring-1 ring-white/10">
                {/* Aspect ratio box so the card never overflows */}
                <div className="relative w-full" style={{ paddingBottom: '62%' }}>
                  <video
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src="/video/home-video.webm" type="video/webm" />
                  </video>

                  {/* Bottom fade overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-background/70 to-transparent pointer-events-none"></div>

                  {/* Live badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-border/60 bg-background/75 px-3 py-1 backdrop-blur-sm shadow">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                    </span>
                    <span className="text-[11px] font-semibold text-foreground">Live Preview</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
}

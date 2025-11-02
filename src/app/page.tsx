import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Heart, Truck, UtensilsCrossed } from 'lucide-react';
import Logo from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Logo />
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Features
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            How It Works
          </Link>
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full pt-12 md:pt-24 lg:pt-32">
          <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                  Connecting Surplus Food with Those in Need
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  FoodChain Connect is a real-time platform that links restaurants and stores with surplus food to charities and volunteers, reducing waste and fighting hunger.
                </p>
                <div className="space-x-4">
                  <Button asChild size="lg">
                    <Link href="/signup">
                      Get Started
                      <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-xl">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
        
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Simple Path from Surplus to Sustenance</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our streamlined process makes it easy for donors to post and for receivers to find and claim food donations quickly and efficiently.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <div className="grid gap-1 text-center">
                <UtensilsCrossed className="h-10 w-10 mx-auto text-accent"/>
                <h3 className="text-lg font-bold">1. Donors Post Food</h3>
                <p className="text-sm text-muted-foreground">
                  Restaurants and stores with surplus food post donation details, including photos and best-before dates, in minutes.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Truck className="h-10 w-10 mx-auto text-accent"/>
                <h3 className="text-lg font-bold">2. Receivers Claim</h3>
                <p className="text-sm text-muted-foreground">
                  Charities and volunteers get real-time alerts for nearby donations and can claim them with a single tap.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Heart className="h-10 w-10 mx-auto text-accent"/>
                <h3 className="text-lg font-bold">3. Community Benefits</h3>
                <p className="text-sm text-muted-foreground">
                  Food reaches those who need it, waste is reduced, and our community becomes stronger and more sustainable.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Built for Speed, Efficiency, and Impact
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform leverages modern technology to ensure food gets where it's needed, fast.
              </p>
            </div>
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Real-Time Donation Feed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Receivers see new donations instantly on a live map and feed, sorted by proximity.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Instant Push Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Automatic alerts notify receivers the moment a new donation is posted in their area.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Secure & Role-Based</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Firebase-powered authentication and security rules ensure data is safe and accessible only to the right users.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} FoodChain Connect. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

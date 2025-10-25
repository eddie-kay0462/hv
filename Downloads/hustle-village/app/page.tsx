import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Code, Headphones, Laptop, Pencil, Search, ShoppingBag, Users } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HeroSection from "@/components/hero-section"
import FeaturedServices from "@/components/featured-services"
import HowItWorks from "@/components/how-it-works"
import Testimonials from "@/components/testimonials"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        <section className="container mx-auto py-12 px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight">Browse Services</h2>
            <p className="text-muted-foreground mt-2">Discover talented students offering services on your campus</p>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-6">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="tutoring">Tutoring</TabsTrigger>
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="music">Music & DJ</TabsTrigger>
                <TabsTrigger value="tech">Tech</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <CategoryCard
                  icon={<BookOpen className="h-8 w-8" />}
                  title="Tutoring"
                  count={42}
                  href="/services/tutoring"
                />
                <CategoryCard icon={<Pencil className="h-8 w-8" />} title="Design" count={28} href="/services/design" />
                <CategoryCard
                  icon={<Headphones className="h-8 w-8" />}
                  title="Music & DJ"
                  count={15}
                  href="/services/music"
                />
                <CategoryCard icon={<Code className="h-8 w-8" />} title="Tech" count={36} href="/services/tech" />
                <CategoryCard
                  icon={<ShoppingBag className="h-8 w-8" />}
                  title="Events"
                  count={19}
                  href="/services/events"
                />
                <CategoryCard
                  icon={<Laptop className="h-8 w-8" />}
                  title="Digital Services"
                  count={24}
                  href="/services/digital"
                />
                <CategoryCard
                  icon={<Users className="h-8 w-8" />}
                  title="Social Media"
                  count={17}
                  href="/services/social-media"
                />
                <Card className="flex items-center justify-center h-40 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <Search className="h-8 w-8 text-muted-foreground mb-2" />
                    <Link href="/services" className="text-sm font-medium text-primary">
                      Browse All Services
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Other tab contents would be similar */}
            <TabsContent value="tutoring">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{/* Tutoring services would go here */}</div>
            </TabsContent>
          </Tabs>
        </section>

        <FeaturedServices />
        <HowItWorks />
        <Testimonials />

        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to start your hustle?</h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Join Hustle Village today and turn your skills into opportunities. Connect with students who need your
              services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">Sign Up Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent" asChild>
                <Link href="/services">Browse Services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function CategoryCard({
  icon,
  title,
  count,
  href,
}: {
  icon: React.ReactNode
  title: string
  count: number
  href: string
}) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <Link href={href}>
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div className="rounded-full bg-primary/10 p-3 mb-4">{icon}</div>
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{count} services</p>
        </CardContent>
      </Link>
    </Card>
  )
}

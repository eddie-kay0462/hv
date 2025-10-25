import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background gradient with pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/5 -z-10">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('/placeholder.svg?height=100&width=100&text=+')", backgroundSize: "24px" }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-6">
            <Badge className="px-3 py-1 text-sm mb-2">Student-Powered Marketplace</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Your Campus, Your Hustle, Your Village
            </h1>
            <p className="text-xl text-muted-foreground max-w-[600px]">
              Connect with talented students offering services on your campus. From tutoring to web development, find
              the help you need from your peers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">Browse Services</Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background overflow-hidden">
                    <Image
                      src={`/placeholder.svg?height=32&width=32&text=👤`}
                      alt="User"
                      width={32}
                      height={32}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">500+</span> students already using Hustle Village
              </p>
            </div>
          </div>

          <div className="relative h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-xl">
            <Image
              src="/placeholder.svg?height=600&width=800&text=Students+Collaborating"
              alt="Students collaborating"
              fill
              className="object-cover"
            />

            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 w-64 bg-background/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-muted">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  🎓
                </div>
                <div>
                  <p className="font-medium">Tutoring Services</p>
                  <p className="text-xs text-muted-foreground">42 available tutors</p>
                </div>
              </div>
            </div>

            <div className="absolute top-10 -right-6 w-64 bg-background/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-muted">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  💻
                </div>
                <div>
                  <p className="font-medium">Tech Services</p>
                  <p className="text-xs text-muted-foreground">36 available developers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, ArrowRight } from "lucide-react"

export default function FeaturedServices() {
  // Sample featured services data with better images
  const featuredServices = [
    {
      id: 1,
      title: "Web Development",
      category: "Tech",
      price: 200,
      rating: 4.9,
      reviews: 18,
      provider: "Kofi Mensah",
      university: "Ashesi University",
      image: "/placeholder.svg?height=300&width=500&text=Web+Development",
    },
    {
      id: 2,
      title: "Calculus Tutoring",
      category: "Tutoring",
      price: 50,
      rating: 4.7,
      reviews: 24,
      provider: "Ama Johnson",
      university: "University of Ghana",
      image: "/placeholder.svg?height=300&width=500&text=Calculus+Tutoring",
    },
    {
      id: 3,
      title: "Logo Design",
      category: "Design",
      price: 150,
      rating: 4.8,
      reviews: 12,
      provider: "Kwame Osei",
      university: "KNUST",
      image: "/placeholder.svg?height=300&width=500&text=Logo+Design",
    },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Services</h2>
            <p className="text-muted-foreground mt-2">Top-rated services from talented students</p>
          </div>
          <Button variant="ghost" className="mt-4 md:mt-0" asChild>
            <Link href="/services" className="group">
              View all services
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service) => (
            <Card
              key={service.id}
              className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-muted/60"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Badge className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-foreground">
                  {service.category}
                </Badge>
              </div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      <Link href={`/services/${service.id}`} className="hover:underline">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground">{service.provider}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">GH₵{service.price}</div>
                    <div className="flex items-center text-sm">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                      <span>{service.rating}</span>
                      <span className="text-muted-foreground ml-1">({service.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center mt-3 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span>{service.university}</span>
                </div>
              </CardContent>
              <CardFooter className="p-5 pt-0 flex justify-between">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/services/${service.id}`}>View Details</Link>
                </Button>
                <Button size="sm">Book Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

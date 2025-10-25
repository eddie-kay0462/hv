import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Star, Search, Filter, MapPin } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            {/* Filters Sidebar */}
            <div className="w-full md:w-64 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Filters</h3>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">
                    Reset
                  </Button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">University</label>
                  <Select defaultValue="ashesi">
                    <SelectTrigger>
                      <SelectValue placeholder="Select university" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ashesi">Ashesi University</SelectItem>
                      <SelectItem value="legon">University of Ghana</SelectItem>
                      <SelectItem value="knust">KNUST</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tutoring">Tutoring</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="music">Music & DJ</SelectItem>
                      <SelectItem value="tech">Tech</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Price Range</label>
                    <span className="text-xs text-muted-foreground">GH₵0 - GH₵500</span>
                  </div>
                  <Slider defaultValue={[0, 500]} min={0} max={1000} step={10} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <Button key={rating} variant="outline" size="sm" className="h-8 px-3">
                        {rating}+
                        <Star className="ml-1 h-3 w-3 fill-primary text-primary" />
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Availability</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="h-8">
                      Weekdays
                    </Button>
                    <Button variant="outline" size="sm" className="h-8">
                      Weekends
                    </Button>
                    <Button variant="outline" size="sm" className="h-8">
                      Mornings
                    </Button>
                    <Button variant="outline" size="sm" className="h-8">
                      Evenings
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Grid */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Services</h1>
                  <p className="text-muted-foreground">Find the perfect service for your needs</p>
                </div>

                <div className="flex w-full md:w-auto gap-2">
                  <div className="relative flex-1 md:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search services..." className="pl-8" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                    <span className="sr-only">Filter</span>
                  </Button>
                  <Select defaultValue="recommended">
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Recommended</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 9 }).map((_, i) => (
                  <ServiceCard key={i} id={i + 1} />
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <Button variant="outline" className="mx-auto">
                  Load More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function ServiceCard({ id }: { id: number }) {
  const services = [
    {
      title: "Web Development",
      category: "Tech",
      price: 200,
      rating: 4.9,
      reviews: 18,
      provider: "Kofi Mensah",
      university: "Ashesi University",
    },
    {
      title: "Calculus Tutoring",
      category: "Tutoring",
      price: 50,
      rating: 4.7,
      reviews: 24,
      provider: "Ama Johnson",
      university: "University of Ghana",
    },
    {
      title: "Logo Design",
      category: "Design",
      price: 150,
      rating: 4.8,
      reviews: 12,
      provider: "Kwame Osei",
      university: "KNUST",
    },
    {
      title: "DJ for Events",
      category: "Music",
      price: 300,
      rating: 5.0,
      reviews: 32,
      provider: "DJ Fiifi",
      university: "Ashesi University",
    },
    {
      title: "Photography",
      category: "Events",
      price: 250,
      rating: 4.6,
      reviews: 15,
      provider: "Abena Photos",
      university: "University of Ghana",
    },
    {
      title: "Mobile App Development",
      category: "Tech",
      price: 350,
      rating: 4.9,
      reviews: 8,
      provider: "Tech Kwesi",
      university: "Ashesi University",
    },
    {
      title: "Essay Editing",
      category: "Tutoring",
      price: 80,
      rating: 4.7,
      reviews: 21,
      provider: "Prof Adjoa",
      university: "KNUST",
    },
    {
      title: "Social Media Management",
      category: "Digital",
      price: 180,
      rating: 4.5,
      reviews: 11,
      provider: "Social Yaa",
      university: "Ashesi University",
    },
    {
      title: "Event Planning",
      category: "Events",
      price: 400,
      rating: 4.8,
      reviews: 16,
      provider: "Events by Kojo",
      university: "University of Ghana",
    },
  ]

  const service = services[(id - 1) % services.length]

  return (
    <Card className="overflow-hidden">
      <div className="aspect-video relative">
        <Image
          src={`/placeholder.svg?height=200&width=400&text=Service+${id}`}
          alt={service.title}
          fill
          className="object-cover"
        />
        <Badge className="absolute top-2 right-2">{service.category}</Badge>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">
              <Link href={`/services/${id}`} className="hover:underline">
                {service.title}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground">{service.provider}</p>
          </div>
          <div className="text-right">
            <div className="font-bold">GH₵{service.price}</div>
            <div className="flex items-center text-sm">
              <Star className="h-3 w-3 fill-primary text-primary mr-1" />
              <span>{service.rating}</span>
              <span className="text-muted-foreground ml-1">({service.reviews})</span>
            </div>
          </div>
        </div>
        <div className="flex items-center mt-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 mr-1" />
          <span>{service.university}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between">
        <Button variant="outline" size="sm" asChild>
          <Link href={`/services/${id}`}>View Details</Link>
        </Button>
        <Button size="sm">Book Now</Button>
      </CardFooter>
    </Card>
  )
}

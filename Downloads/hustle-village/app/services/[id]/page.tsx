import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Clock, MessageSquare, Share2, Heart, ChevronLeft } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const serviceId = Number.parseInt(params.id)

  // Mock service data
  const service = {
    id: serviceId,
    title: "Web Development",
    category: "Tech",
    price: 200,
    rating: 4.9,
    reviews: 18,
    provider: "Kofi Mensah",
    university: "Ashesi University",
    description:
      "Professional web development services for students and student organizations. I can help you build responsive websites, landing pages, and web applications using modern technologies like React, Next.js, and Tailwind CSS.",
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Node.js"],
    availability: "Weekdays after 4pm, Weekends all day",
    location: "On campus or remote",
    images: [1, 2, 3, 4],
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild className="mb-4">
              <Link href="/services">
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back to services
              </Link>
            </Button>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                {/* Service Images */}
                <div className="grid grid-cols-4 gap-2 h-80">
                  <div className="col-span-3 row-span-2 relative rounded-lg overflow-hidden">
                    <Image
                      src={`/placeholder.svg?height=400&width=600&text=Service+Image+1`}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {service.images.slice(1).map((img, i) => (
                    <div key={i} className="relative rounded-lg overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=200&width=200&text=Image+${i + 2}`}
                        alt={`${service.title} image ${i + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Service Details */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge>{service.category}</Badge>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Heart className="h-5 w-5" />
                        <span className="sr-only">Save</span>
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Share2 className="h-5 w-5" />
                        <span className="sr-only">Share</span>
                      </Button>
                    </div>
                  </div>

                  <h1 className="text-3xl font-bold">{service.title}</h1>

                  <div className="flex items-center mt-2 mb-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="ml-1 font-medium">{service.rating}</span>
                      <span className="text-muted-foreground ml-1">({service.reviews} reviews)</span>
                    </div>
                    <div className="mx-2 text-muted-foreground">•</div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{service.university}</span>
                    </div>
                  </div>

                  <Tabs defaultValue="description" className="mt-6">
                    <TabsList>
                      <TabsTrigger value="description">Description</TabsTrigger>
                      <TabsTrigger value="reviews">Reviews</TabsTrigger>
                      <TabsTrigger value="provider">Provider</TabsTrigger>
                    </TabsList>

                    <TabsContent value="description" className="space-y-4 mt-4">
                      <div>
                        <h3 className="font-medium mb-2">About this service</h3>
                        <p>{service.description}</p>
                      </div>

                      <div>
                        <h3 className="font-medium mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {service.skills.map((skill, i) => (
                            <Badge key={i} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h3 className="font-medium mb-2">Availability</h3>
                          <div className="flex items-start">
                            <Clock className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                            <span>{service.availability}</span>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-medium mb-2">Location</h3>
                          <div className="flex items-start">
                            <MapPin className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground" />
                            <span>{service.location}</span>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="reviews" className="space-y-4 mt-4">
                      {/* Reviews would go here */}
                      <div className="space-y-4">
                        {[1, 2, 3].map((review) => (
                          <div key={review} className="border-b pb-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <Avatar className="h-10 w-10 mr-2">
                                  <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                                  <AvatarFallback>UN</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">John Doe</div>
                                  <div className="text-xs text-muted-foreground">2 weeks ago</div>
                                </div>
                              </div>
                              <div className="flex items-center">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${i < 5 ? "fill-primary text-primary" : "text-muted-foreground"}`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="mt-2 text-sm">
                              Great service! Kofi was very professional and delivered the project on time. Would
                              definitely recommend.
                            </p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="provider" className="space-y-4 mt-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={`/placeholder.svg?height=64&width=64`} />
                          <AvatarFallback>KM</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium text-lg">{service.provider}</h3>
                          <p className="text-muted-foreground">Computer Science, Year 3</p>
                          <div className="flex items-center mt-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span className="ml-1">
                              {service.rating} ({service.reviews} reviews)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-2">About me</h3>
                        <p>
                          I'm a third-year Computer Science student at Ashesi University with a passion for web
                          development. I've been freelancing for over 2 years and have worked with various clients both
                          on and off campus.
                        </p>
                      </div>

                      <Button className="w-full" variant="outline" asChild>
                        <Link href={`/profile/${service.provider.toLowerCase().replace(" ", "-")}`}>
                          View Full Profile
                        </Link>
                      </Button>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>

              {/* Booking Card */}
              <div>
                <Card className="sticky top-6">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold">GH₵{service.price}</div>
                      <div className="text-sm text-muted-foreground">per project</div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Select a date</label>
                        <Calendar mode="single" className="border rounded-md p-2" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Time slot</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9-11">9:00 AM - 11:00 AM</SelectItem>
                            <SelectItem value="11-1">11:00 AM - 1:00 PM</SelectItem>
                            <SelectItem value="2-4">2:00 PM - 4:00 PM</SelectItem>
                            <SelectItem value="4-6">4:00 PM - 6:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Message</label>
                        <Textarea placeholder="Tell the provider what you need..." />
                      </div>
                    </div>

                    <Button className="w-full">Book Now</Button>

                    <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Contact Provider
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ama Darko",
      role: "Computer Science Student",
      university: "Ashesi University",
      content:
        "Hustle Village helped me find an amazing web developer for my final year project. The platform made it easy to connect with talented students on campus.",
      rating: 5,
      image: "/placeholder.svg?height=100&width=100&text=AD",
    },
    {
      name: "Kwesi Appiah",
      role: "Business Administration Student",
      university: "University of Ghana",
      content:
        "I've been tutoring through Hustle Village for 6 months now. It's a great way to earn extra income while helping fellow students succeed in their courses.",
      rating: 5,
      image: "/placeholder.svg?height=100&width=100&text=KA",
    },
    {
      name: "Efua Mensah",
      role: "Engineering Student",
      university: "KNUST",
      content:
        "Finding a reliable graphic designer for my club's event posters was so simple with Hustle Village. The booking system is straightforward and secure.",
      rating: 4,
      image: "/placeholder.svg?height=100&width=100&text=EM",
    },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30 -z-10">
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "url('/placeholder.svg?height=20&width=20&text=+')", backgroundSize: "20px" }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">What Students Say</h2>
          <p className="text-muted-foreground mt-2">
            Hear from students who have used Hustle Village to find services or grow their side hustles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background overflow-hidden hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="p-6 relative">
                  <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
                  <div className="flex items-center gap-2 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mb-6 text-muted-foreground">"{testimonial.content}"</p>
                </div>

                <div className="border-t p-6 bg-muted/30">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-background">
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.university}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-1 w-1 rounded-full bg-primary"></div>
            <div className="h-1 w-1 rounded-full bg-primary"></div>
            <div className="h-1 w-1 rounded-full bg-primary"></div>
          </div>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Join over 500 students across multiple universities who are already using Hustle Village to connect,
            collaborate, and earn.
          </p>
        </div>
      </div>
    </section>
  )
}

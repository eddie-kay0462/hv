import Image from "next/image"
import { CheckCircle, Search, Calendar, Star } from "lucide-react"

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Find Services",
      description: "Browse through a variety of services offered by talented students on your campus.",
      image: "/placeholder.svg?height=200&width=200&text=Search",
    },
    {
      icon: Calendar,
      title: "Book & Schedule",
      description: "Choose a time slot that works for you and book the service with secure payment.",
      image: "/placeholder.svg?height=200&width=200&text=Calendar",
    },
    {
      icon: CheckCircle,
      title: "Get It Done",
      description: "Meet with the service provider and get your task completed professionally.",
      image: "/placeholder.svg?height=200&width=200&text=Complete",
    },
    {
      icon: Star,
      title: "Rate & Review",
      description: "Share your experience and help other students find the best service providers.",
      image: "/placeholder.svg?height=200&width=200&text=Review",
    },
  ]

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full -translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Simple steps to get started with Hustle Village and connect with student service providers on your campus
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/10 rounded-full scale-[1.2] group-hover:scale-[1.3] transition-transform duration-300" />
                <div className="relative z-10 rounded-full bg-background border border-muted p-4 shadow-md group-hover:-translate-y-1 transition-transform duration-300">
                  <Image
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    width={80}
                    height={80}
                    className="h-20 w-20"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-4 border-background">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-background rounded-xl shadow-lg border border-muted/60 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative h-40 w-40 rounded-full overflow-hidden border-4 border-primary/20">
              <Image
                src="/placeholder.svg?height=160&width=160&text=Campus+Life"
                alt="Campus Life"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Ready to join the village?</h3>
              <p className="text-muted-foreground mb-4">
                Whether you're looking to offer your skills or find help, Hustle Village connects you with your campus
                community.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium">Verified Students</div>
                <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium">Secure Payments</div>
                <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium">Campus-Specific</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

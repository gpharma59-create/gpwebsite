import { Card, CardContent, CardHeader } from "@/components/ui/card"

const testimonials = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Veterinary Surgeon",
    clinic: "Kumar Veterinary Clinic, Thane",
    text: "GP Pharma products have been instrumental in my practice. The quality is consistent, and my clients see real results. Highly recommended!",
    rating: 5,
  },
  {
    name: "Farmer Amit Patel",
    role: "Dairy Farmer",
    location: "Maharashtra",
    text: "Using GP BOOST for my cattle herd has significantly improved their health and milk production. Great value for money!",
    rating: 5,
  },
  {
    name: "Dr. Priya Sharma",
    role: "Pet Veterinarian",
    clinic: "Happy Paws Clinic",
    text: "My pet owners trust GP Pharma products. The safety profile and effectiveness are excellent. I've been recommending them for years.",
    rating: 5,
  },
  {
    name: "Farmer Suresh Desai",
    role: "Poultry Farmer",
    location: "Thane",
    text: "TIKNILL products have reduced disease incidence in my poultry significantly. The support team is also very helpful.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by veterinarians and farmers across the region
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 bg-gradient-to-br from-blue-50 to-green-50 hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary font-semibold">{testimonial.role}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.clinic || testimonial.location}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic leading-relaxed">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

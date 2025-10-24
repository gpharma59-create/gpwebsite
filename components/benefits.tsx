import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const benefits = [
  {
    title: "Scientifically Formulated",
    description:
      "All products are developed through rigorous research and testing to ensure maximum efficacy and safety for animals.",
    icon: "🔬",
  },
  {
    title: "Quality Assured",
    description:
      "Every batch undergoes strict quality control measures and meets international pharmaceutical standards.",
    icon: "✓",
  },
  {
    title: "Veterinarian Approved",
    description:
      "Recommended and trusted by veterinary professionals across the country for their reliability and results.",
    icon: "👨‍⚕️",
  },
  {
    title: "Affordable Pricing",
    description:
      "We believe quality healthcare shouldn't be expensive. Our competitive pricing makes care accessible to all.",
    icon: "💰",
  },
  {
    title: "Wide Range",
    description:
      "From dewormers to supplements, injections to topicals - we have comprehensive solutions for all animal health needs.",
    icon: "📦",
  },
  {
    title: "Expert Support",
    description:
      "Our team of veterinary experts is always available to provide guidance and support for product selection.",
    icon: "📞",
  },
]

export default function Benefits() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Why Choose GP Pharma</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We stand out in the veterinary pharmaceutical industry through our commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 bg-white">
              <CardHeader>
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <CardTitle className="text-xl">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, Zap, Leaf } from "lucide-react"

const reasons = [
  {
    icon: TrendingUp,
    title: "Proven Results",
    description:
      "Our products deliver measurable improvements in animal health, productivity, and growth rates. Backed by years of field data and veterinary feedback.",
  },
  {
    icon: Users,
    title: "Expert Support",
    description:
      "Our team of veterinary professionals is always available to provide guidance, product recommendations, and technical support.",
  },
  {
    icon: Zap,
    title: "Fast Acting",
    description:
      "Formulated for rapid action and effectiveness. Most products show visible results within days of administration.",
  },
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description:
      "We use natural and safe ingredients wherever possible, ensuring minimal side effects and maximum safety for animals.",
  },
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Veterinarians Choose GP Pharma
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover what sets us apart in the veterinary pharmaceutical industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="border-0 bg-white hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{reason.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">GP Pharma Advantage</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-3">100%</div>
              <p className="text-muted-foreground">Quality Guarantee on all products</p>
              <p className="text-sm text-primary font-semibold mt-2">Money-back guarantee if unsatisfied</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary mb-3">24/7</div>
              <p className="text-muted-foreground">Customer support availability</p>
              <p className="text-sm text-secondary font-semibold mt-2">Expert advice whenever you need it</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">50+</div>
              <p className="text-muted-foreground">Formulations in our portfolio</p>
              <p className="text-sm text-accent font-semibold mt-2">Solutions for every animal health need</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

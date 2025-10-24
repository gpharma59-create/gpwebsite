import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const researchPoints = [
  {
    title: "Continuous Innovation",
    description:
      "Our dedicated R&D team constantly develops new formulations based on latest veterinary science and animal health research.",
  },
  {
    title: "Quality Testing",
    description:
      "Every product undergoes rigorous laboratory testing for purity, potency, and safety before reaching the market.",
  },
  {
    title: "Clinical Trials",
    description:
      "We conduct extensive field trials with veterinarians to ensure real-world efficacy and safety of all formulations.",
  },
  {
    title: "Regulatory Compliance",
    description:
      "All products comply with national and international pharmaceutical standards and regulations for veterinary medicines.",
  },
]

export default function Research() {
  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Research & Development</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Committed to advancing veterinary science through rigorous research and innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {researchPoints.map((point, index) => (
            <Card key={index} className="border-0 bg-white hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-primary">{point.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Our Commitment to Excellence</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">100%</p>
              <p className="text-muted-foreground">Quality Assurance on all products</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-secondary mb-2">50+</p>
              <p className="text-muted-foreground">Formulations in our portfolio</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent mb-2">ISO</p>
              <p className="text-muted-foreground">Certified manufacturing facility</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

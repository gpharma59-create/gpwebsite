import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const products = [
  {
    id: 1,
    name: "GP BOOST Bolus",
    category: "Nutritional Supplements",
    description:
      "Probiotics, enzymes, and amino acids for optimal animal health. Enhances digestion and nutrient absorption.",
    price: "₹450",
    image: "/gp-boost-bolus-supplement.jpg",
    benefits: ["Improves digestion", "Boosts immunity", "Enhances growth"],
  },
  {
    id: 2,
    name: "TIKNILL Spray",
    category: "Antiparasitic",
    description: "Effective external parasite control with natural oils. Safe for all animal types.",
    price: "₹155",
    image: "/tiknill-spray-veterinary.jpg",
    benefits: ["Kills parasites", "Natural formula", "Long-lasting"],
  },
  {
    id: 3,
    name: "WORNILL Plus",
    category: "Dewormers",
    description: "Comprehensive internal parasite elimination formula. Effective against multiple worm types.",
    price: "₹55",
    image: "/wornill-plus-dewormer.jpg",
    benefits: ["Broad spectrum", "Fast acting", "Safe dosage"],
  },
  {
    id: 4,
    name: "G-MACT Injection",
    category: "Injectable Solutions",
    description: "Ivermectin injection for livestock health management. Professional-grade formulation.",
    price: "₹145",
    image: "/g-mact-injection-veterinary.jpg",
    benefits: ["Rapid action", "Precise dosing", "Sterile"],
  },
  {
    id: 5,
    name: "GP-BOOST CAL",
    category: "Mineral Supplements",
    description: "Calcium and phosphorus for strong bone development. Essential for growing animals.",
    price: "₹280",
    image: "/gp-boost-cal-mineral.jpg",
    benefits: ["Strong bones", "Balanced minerals", "Growth support"],
  },
  {
    id: 6,
    name: "TIKNILL Advance Soap",
    category: "Medicated Soap",
    description: "Permethrin-based soap for skin health and parasite control. Gentle yet effective.",
    price: "₹90",
    image: "/tiknill-advance-soap.jpg",
    benefits: ["Skin health", "Parasite control", "Gentle formula"],
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Featured Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our most popular veterinary medicines and supplements trusted by professionals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
              <div className="relative overflow-hidden h-48 bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription className="text-primary font-semibold">{product.category}</CardDescription>
                  </div>
                  <span className="text-lg font-bold text-secondary">{product.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{product.description}</p>
                <div className="mb-4 space-y-1">
                  {product.benefits.map((benefit, idx) => (
                    <p key={idx} className="text-sm text-primary flex items-center gap-2">
                      <span>•</span> {benefit}
                    </p>
                  ))}
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Know More</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

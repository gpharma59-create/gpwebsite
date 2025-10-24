import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const categories = [
  {
    name: "Dewormers & Antiparasitics",
    description: "Comprehensive range of internal and external parasite control solutions for all animal types.",
    products: ["WORNILL Series", "TIKNILL Spray", "TIKNILL Ointment", "TIKNILL Pour-on"],
    icon: "🐛",
  },
  {
    name: "Injectable Solutions",
    description: "Professional-grade injectable medicines for precise dosing and rapid therapeutic action.",
    products: ["G-MACT Injection", "Veterinary Injectables", "Sterile Formulations"],
    icon: "💉",
  },
  {
    name: "Nutritional Supplements",
    description: "Probiotics, vitamins, minerals, and amino acids for optimal animal growth and health.",
    products: ["GP BOOST Bolus", "GP-BOOST CAL", "GP-BOOST GEL", "Mineral Supplements"],
    icon: "🥗",
  },
  {
    name: "Medicated Soaps & Topicals",
    description: "Specialized skin care and parasite control products for external application.",
    products: ["TIKNILL Advance Soap", "TIKNILL Liquid", "Medicated Formulations"],
    icon: "🧼",
  },
  {
    name: "Uterine Tonics",
    description: "Specialized formulations for reproductive health and post-partum care in livestock.",
    products: ["GP-BOOST UTRO", "Reproductive Health Solutions"],
    icon: "🏥",
  },
  {
    name: "Wound Healing",
    description: "Advanced wound care products with Ayurvedic formulations for faster healing.",
    products: ["TIKNILL Wound Healing Spray", "Veterinary Care Solutions"],
    icon: "🩹",
  },
]

export default function ProductCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Product Categories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete solutions for every aspect of animal healthcare
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300 border-0 bg-gradient-to-br from-blue-50 to-green-50"
            >
              <CardHeader>
                <div className="text-5xl mb-4">{category.icon}</div>
                <CardTitle className="text-xl">{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{category.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-primary">Key Products:</p>
                  <ul className="space-y-1">
                    {category.products.map((product, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="text-primary">→</span> {product}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

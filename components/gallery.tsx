import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Gallery() {
  const galleryItems = [
    {
      src: "/placeholder.svg?key=gallery1",
      alt: "Veterinary care",
      title: "Professional Veterinary Care",
      description: "Our products support veterinarians in providing best-in-class animal healthcare",
    },
    {
      src: "/placeholder.svg?key=gallery2",
      alt: "Healthy animals",
      title: "Healthy Livestock",
      description: "Thriving cattle and livestock thanks to GP Pharma nutritional supplements",
    },
    {
      src: "/placeholder.svg?key=gallery3",
      alt: "Products",
      title: "Quality Products",
      description: "Our complete range of veterinary medicines and supplements",
    },
    {
      src: "/placeholder.svg?key=gallery4",
      alt: "Farm environment",
      title: "Farm Success",
      description: "Improved productivity and animal welfare on farms using our solutions",
    },
    {
      src: "/placeholder.svg?key=gallery5",
      alt: "Animal care",
      title: "Pet Care Excellence",
      description: "Companion animals receiving optimal care with GP Pharma products",
    },
    {
      src: "/placeholder.svg?key=gallery6",
      alt: "Happy animals",
      title: "Happy & Healthy",
      description: "Visible improvement in animal health and vitality",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Work in Action</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See the real-world impact of GP Pharma products across farms, clinics, and homes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 group h-64"
            >
              <img
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-4">
                <p className="text-white font-semibold text-right">{item.title}</p>
                <p className="text-white/80 text-sm text-right mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Dairy Farm Transformation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A dairy farm in Thane increased milk production by 25% within 3 months of using GP BOOST supplements.
                </p>
                <p className="text-sm text-primary font-semibold">Result: ₹5 Lakh additional annual income</p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Poultry Health Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A poultry farm reduced disease incidence by 60% using TIKNILL and WORNILL products.
                </p>
                <p className="text-sm text-secondary font-semibold">Result: Healthier birds, better egg production</p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Veterinary Clinic Success</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A veterinary clinic improved client satisfaction by 40% by recommending GP Pharma products.
                </p>
                <p className="text-sm text-accent font-semibold">Result: Increased repeat business and referrals</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent } from "@/components/ui/card"

const galleryImages = Array.from({ length: 11 }, (_, i) => ({
  id: i + 1,
  src: `/product-gallery-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Product Gallery Image ${i + 1}`,
}))

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Product Gallery</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our wide range of veterinary medicines and supplements.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {galleryImages.map((image) => (
            <div key={image.id} className="break-inside-avoid">
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-none shadow-md">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

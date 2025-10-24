import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-blue-50 via-white to-green-50"
      aria-label="GP Pharma - Leading Veterinary Pharmaceutical Company"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <header className="animate-fade-in-up">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Trusted by Veterinarians Nationwide
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Your Partner in Veterinary Excellence
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            GP Pharma is your trusted partner in veterinary health. We specialize in research, manufacture, and
            distribution of high-quality veterinary medicines and supplements for cattle, poultry, pets, and more.
            Our commitment to animal wellness drives everything we do.
          </p>
          <nav className="flex flex-col sm:flex-row gap-4" aria-label="Main navigation">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              aria-label="Browse our veterinary products catalog"
            >
              View Our Products
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 bg-transparent"
              aria-label="Learn more about GP Pharma services"
            >
              Learn More
            </Button>
          </nav>

          {/* Company Statistics */}
          <section className="mt-12 grid grid-cols-3 gap-6" aria-label="Company achievements">
            <article>
              <p className="text-3xl font-bold text-primary" aria-label="Over 50 products">50+</p>
              <p className="text-sm text-muted-foreground">Veterinary Products</p>
            </article>
            <article>
              <p className="text-3xl font-bold text-secondary" aria-label="Over 15 years experience">15+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </article>
            <article>
              <p className="text-3xl font-bold text-accent" aria-label="Over 10,000 satisfied customers">10K+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </article>
          </section>
        </header>

        <aside className="animate-slide-in-right hidden md:block" aria-label="Healthy animals image">
          <img
            src="/healthy-animals-cows-dogs-cats-farm-veterinary.jpg"
            alt="Healthy farm animals including cows, dogs, and cats receiving professional veterinary care at GP Pharma facilities"
            className="w-full h-auto rounded-2xl shadow-2xl"
            width="600"
            height="400"
            loading="eager"
          />
        </aside>
      </div>
    </section>
  )
}

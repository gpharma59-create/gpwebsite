export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">About GP Pharma</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dedicated to advancing veterinary healthcare through innovation and quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/veterinarian-examining-animals-professional-care.jpg"
              alt="Veterinary care"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to promoting animal health, productivity, and wellbeing through
                scientifically-formulated veterinary medicines and nutritional supplements. Our mission is to provide
                accessible, affordable, and effective healthcare solutions for all types of animals - from livestock to
                companion pets.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-secondary mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading veterinary pharmaceutical company trusted by veterinarians and farmers across the
                region for quality, innovation, and ethical practices. We envision a future where every animal receives
                the best possible healthcare.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-accent mb-3">Our Values</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span>Quality assurance in every product</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span>Animal welfare and ethical practices</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span>Continuous research and innovation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span>Customer satisfaction and support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Our Journey</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">2009</p>
              <p className="text-muted-foreground">Company Founded with vision for quality veterinary care</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-secondary mb-2">2015</p>
              <p className="text-muted-foreground">Expanded product line to 25+ formulations</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">2019</p>
              <p className="text-muted-foreground">Achieved ISO certification for quality standards</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">2024</p>
              <p className="text-muted-foreground">Serving 10,000+ customers across the region</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

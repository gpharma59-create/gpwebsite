import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Products from "@/components/products"
import WhyChoose from "@/components/why-choose"
import ProductCategories from "@/components/product-categories"
import Benefits from "@/components/benefits"
import Testimonials from "@/components/testimonials"
import Gallery from "@/components/gallery"
import Research from "@/components/research"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import SEOOptimization from "@/components/seo-optimization"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <SEOOptimization />
      <Header />
      <Hero />
      <About />
      <Benefits />
      <Products />
      <ProductCategories />
      <WhyChoose />
      <Research />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}

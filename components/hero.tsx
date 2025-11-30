import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, Activity, Users } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70vh] h-[70vh] rounded-full  blur-3xl" />
        <div className="absolute top-[40%] -left-[10%] w-[50vh] h-[50vh] rounded-full  blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Content Column */}
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium mb-6 border border-blue-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Leading Veterinary Pharmaceuticals
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Advancing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Animal Health</span> with Science
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Trusted by veterinarians and farmers nationwide. We deliver high-quality medicines and supplements to ensure the well-being of your livestock and pets.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 rounded-full px-8 h-12 text-base" asChild>
                <a href="#products">
                  Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-blue-600 rounded-full px-8 h-12 text-base" asChild>
                <a href="#contact">
                  Contact Us
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <div>
                <p className="text-3xl font-bold text-slate-900">50+</p>
                <p className="text-sm text-slate-500 font-medium">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">15+</p>
                <p className="text-sm text-slate-500 font-medium">Years Exp.</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">10k+</p>
                <p className="text-sm text-slate-500 font-medium">Clients</p>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative lg:h-[600px] flex items-center justify-center animate-fade-in">
            <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-full">
              {/* Decorative frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-teal-400 rounded-[2rem] rotate-3 opacity-10 scale-105" />

              <img
                src="/healthy-animals-cows-dogs-cats-farm-veterinary.jpg"
                alt="Veterinarian examining a cow"
                className="relative w-full h-full object-cover rounded-[2rem] shadow-2xl border-4 border-white"
              />

              {/* Floating Card 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce-slow">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Quality</p>
                  <p className="text-sm font-bold text-slate-900">Certified Safe</p>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute top-10 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce-slow delay-700">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Results</p>
                  <p className="text-sm font-bold text-slate-900">Fast Acting</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

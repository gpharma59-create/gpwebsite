"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between" role="navigation" aria-label="Main navigation">
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="GP Pharma - Home">
            <img
              src="/placeholder-logo.svg"
              alt="GP Pharma Logo - Leading Veterinary Pharmaceutical Company"
              className="h-12 object-contain"
              width="48"
              height="48"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#about"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="Learn about GP Pharma company"
          >
            About
          </Link>
          <Link
            href="#products"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="Browse our veterinary products"
          >
            Products
          </Link>
          <Link
            href="#why-choose"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="Why choose GP Pharma"
          >
            Why Us
          </Link>
          <Link
            href="#research"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="Our veterinary research"
          >
            Research
          </Link>
          <Link
            href="#gallery"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="View our gallery"
          >
            Gallery
          </Link>
          <Link
            href="#contact"
            className="text-foreground hover:text-primary transition-colors font-medium"
            aria-label="Contact GP Pharma"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-b border-border"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 py-4 space-y-3">
            <Link
              href="#about"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              About GP Pharma
            </Link>
            <Link
              href="#products"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Veterinary Products
            </Link>
            <Link
              href="#why-choose"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Why Choose Us
            </Link>
            <Link
              href="#research"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Research & Development
            </Link>
            <Link
              href="#gallery"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="#contact"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

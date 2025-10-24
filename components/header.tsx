"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">GP</span>
          </div>
          <span className="font-bold text-xl text-foreground">GP Pharma</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-foreground hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#products" className="text-foreground hover:text-primary transition-colors">
            Products
          </Link>
          <Link href="#why-choose" className="text-foreground hover:text-primary transition-colors">
            Why Us
          </Link>
          <Link href="#gallery" className="text-foreground hover:text-primary transition-colors">
            Gallery
          </Link>
          <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-border">
          <div className="px-4 py-4 space-y-3">
            <Link href="#about" className="block text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#products" className="block text-foreground hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="#why-choose" className="block text-foreground hover:text-primary transition-colors">
              Why Us
            </Link>
            <Link href="#gallery" className="block text-foreground hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link href="#contact" className="block text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">GP</span>
              </div>
              <span className="font-bold text-lg">GP Pharma</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Your trusted partner in veterinary health and animal wellness. Committed to quality, innovation, and
              animal care excellence since 2009.
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:g.ppharma12@gmail.com" className="hover:text-white transition-colors">
                  g.ppharma12@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+917000587346" className="hover:text-white transition-colors">
                  +91 7000587346
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <MapPin size={16} aria-hidden="true" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="#about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="#why-choose" className="hover:text-white transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Products</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Nutritional Supplements
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Dewormers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Antiparasitics
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Injectable Solutions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Medicated Soaps
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Information</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://facebook.com/gppharma"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow GP Pharma on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com/gppharma"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Follow GP Pharma on Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter size={20} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/company/gppharma"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Follow GP Pharma on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com/gppharma"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow GP Pharma on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-white/60">Subscribe to our newsletter for veterinary health updates and product offers</p>
          </div>
        </div>


        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-white/70 gap-4">
            <p>&copy; 2025 GP Pharma. All rights reserved. | Veterinary Pharmaceutical Excellence | Trusted by Veterinarians Worldwide</p>
            <nav className="flex gap-6" aria-label="Footer navigation">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap.xml" className="hover:text-white transition-colors">
                Sitemap
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

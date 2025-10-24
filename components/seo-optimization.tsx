import React from 'react'
import { generateJsonLd, STRUCTURED_DATA } from '@/lib/seo'

export default function SEOOptimization() {
    return (
        <>
            {/* Additional Structured Data for Homepage */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "name": "GP Pharma",
                    "url": "https://gppharma.com",
                    "description": "Leading veterinary pharmaceutical company specializing in animal health products",
                    "potentialAction": {
                        "@type": "SearchAction",
                        "target": "https://gppharma.com/search?q={search_term_string}",
                        "query-input": "required name=search_term_string"
                    },
                    "publisher": STRUCTURED_DATA.organization
                })}
            />

            {/* BreadcrumbList for better navigation */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "Home",
                            "item": "https://gppharma.com"
                        }
                    ]
                })}
            />

            {/* FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        {
                            "@type": "Question",
                            "name": "What types of veterinary products does GP Pharma offer?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "GP Pharma offers a comprehensive range of veterinary products including nutritional supplements, dewormers, antiparasitics, injectable solutions, and medicated soaps for cattle, poultry, pets, and livestock."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "How long has GP Pharma been in business?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "GP Pharma has been serving the veterinary community for over 15 years, providing high-quality pharmaceutical products and trusted expertise in animal health."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "Where can I contact GP Pharma?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "You can contact GP Pharma via email at g.ppharma12@gmail.com or by phone at +91 7000587346. We serve customers worldwide."
                            }
                        }
                    ]
                })}
            />

            {/* LocalBusiness Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={generateJsonLd({
                    "@context": "https://schema.org",
                    "@type": "LocalBusiness",
                    "name": "GP Pharma",
                    "description": "Veterinary pharmaceutical company specializing in animal health products",
                    "url": "https://gppharma.com",
                    "telephone": "+91 7000587346",
                    "email": "g.ppharma12@gmail.com",
                    "address": {
                        "@type": "PostalAddress",
                        "addressCountry": "India"
                    },
                    "openingHours": "Mo-Fr 09:00-18:00",
                    "priceRange": "$$",
                    "paymentAccepted": "Cash, Credit Card, Bank Transfer",
                    "currenciesAccepted": "INR, USD, EUR"
                })}
            />
        </>
    )
}

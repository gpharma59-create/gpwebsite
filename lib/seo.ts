// SEO Configuration and Constants
export const SEO_CONFIG = {
    siteName: 'GP Pharma',
    siteUrl: 'https://gppharma.com', // Replace with your actual domain
    description: 'GP Pharma is your trusted partner in veterinary health. We specialize in research, manufacture, and distribution of high-quality veterinary medicines and supplements for cattle, poultry, pets, and more.',
    keywords: [
        'veterinary medicine',
        'animal health',
        'veterinary pharmaceuticals',
        'cattle medicine',
        'poultry medicine',
        'pet medicine',
        'veterinary supplements',
        'animal healthcare',
        'veterinary products',
        'livestock medicine',
        'GP Pharma',
        'veterinary excellence',
        'animal wellness',
        'veterinary research',
        'pharmaceutical manufacturing'
    ],
    author: 'GP Pharma',
    twitterHandle: '@gppharma', // Replace with your actual Twitter handle
    facebookAppId: '', // Add your Facebook App ID if you have one
    googleAnalyticsId: '', // Add your GA4 ID if you have one
    googleTagManagerId: '', // Add your GTM ID if you have one
}

// Structured Data Schemas
export const STRUCTURED_DATA = {
    organization: {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "GP Pharma",
        "url": SEO_CONFIG.siteUrl,
        "logo": `${SEO_CONFIG.siteUrl}/placeholder-logo.svg`,
        "description": SEO_CONFIG.description,
        "foundingDate": "2009", // Update with actual founding date
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Your Street Address", // Update with actual address
            "addressLocality": "Your City",
            "addressRegion": "Your State",
            "postalCode": "Your Postal Code",
            "addressCountry": "Your Country"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+1-XXX-XXX-XXXX", // Update with actual phone
            "contactType": "customer service",
            "areaServed": "Worldwide",
            "availableLanguage": ["English"]
        },
        "sameAs": [
            // Add your social media URLs here
            // "https://www.facebook.com/gppharma",
            // "https://www.twitter.com/gppharma",
            // "https://www.linkedin.com/company/gppharma"
        ]
    },

    pharmaceuticalCompany: {
        "@context": "https://schema.org",
        "@type": "PharmaceuticalCompany",
        "name": "GP Pharma",
        "url": SEO_CONFIG.siteUrl,
        "description": SEO_CONFIG.description,
        "areaServed": "Worldwide",
        "medicalSpecialty": [
            "Veterinary Medicine",
            "Animal Health",
            "Livestock Healthcare",
            "Pet Medicine"
        ]
    },

    product: {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Veterinary Medicines and Supplements",
        "description": "High-quality veterinary medicines and supplements for cattle, poultry, pets, and livestock",
        "brand": {
            "@type": "Brand",
            "name": "GP Pharma"
        },
        "category": "Veterinary Pharmaceuticals",
        "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "priceCurrency": "USD",
            "seller": {
                "@type": "Organization",
                "name": "GP Pharma"
            }
        }
    }
}

// Meta Tags Generator
export function generateMetaTags({
    title,
    description,
    keywords = [],
    image = '/placeholder.jpg',
    url = '',
    type = 'website'
}: {
    title: string
    description: string
    keywords?: string[]
    image?: string
    url?: string
    type?: string
}) {
    const fullTitle = title.includes(SEO_CONFIG.siteName) ? title : `${title} | ${SEO_CONFIG.siteName}`
    const fullUrl = url ? `${SEO_CONFIG.siteUrl}${url}` : SEO_CONFIG.siteUrl
    const fullImage = image.startsWith('http') ? image : `${SEO_CONFIG.siteUrl}${image}`
    const allKeywords = [...SEO_CONFIG.keywords, ...keywords].join(', ')

    return {
        title: fullTitle,
        description,
        keywords: allKeywords,
        openGraph: {
            title: fullTitle,
            description,
            url: fullUrl,
            siteName: SEO_CONFIG.siteName,
            images: [
                {
                    url: fullImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: 'en_US',
            type,
        },
        twitter: {
            card: 'summary_large_image',
            title: fullTitle,
            description,
            images: [fullImage],
            creator: SEO_CONFIG.twitterHandle,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        alternates: {
            canonical: fullUrl,
        },
    }
}

// JSON-LD Generator
export function generateJsonLd(data: any) {
    return {
        __html: JSON.stringify(data)
    }
}

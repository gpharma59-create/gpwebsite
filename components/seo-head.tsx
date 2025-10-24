import React from 'react'

interface SEOHeadProps {
    title?: string
    description?: string
    keywords?: string[]
    image?: string
    url?: string
    type?: string
    noindex?: boolean
    canonical?: string
}

export default function SEOHead({
    title,
    description,
    keywords = [],
    image,
    url,
    type = 'website',
    noindex = false,
    canonical
}: SEOHeadProps) {
    return (
        <>
            {/* Basic Meta Tags */}
            {title && <title>{title}</title>}
            {description && <meta name="description" content={description} />}
            {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}

            {/* Robots */}
            <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />

            {/* Canonical URL */}
            {canonical && <link rel="canonical" href={canonical} />}

            {/* Open Graph */}
            {title && <meta property="og:title" content={title} />}
            {description && <meta property="og:description" content={description} />}
            {image && <meta property="og:image" content={image} />}
            {url && <meta property="og:url" content={url} />}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="GP Pharma" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            {title && <meta name="twitter:title" content={title} />}
            {description && <meta name="twitter:description" content={description} />}
            {image && <meta name="twitter:image" content={image} />}

            {/* Additional SEO Meta Tags */}
            <meta name="author" content="GP Pharma" />
            <meta name="publisher" content="GP Pharma" />
            <meta name="copyright" content="GP Pharma" />
            <meta name="language" content="en" />
            <meta name="revisit-after" content="7 days" />
            <meta name="rating" content="general" />
            <meta name="distribution" content="global" />

            {/* Mobile Optimization */}
            <meta name="mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

            {/* Performance */}
            <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
            <meta name="format-detection" content="telephone=no" />
        </>
    )
}

import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'GP Pharma - Veterinary Excellence',
        short_name: 'GP Pharma',
        description: 'Your trusted partner in veterinary health. High-quality veterinary medicines and supplements for cattle, poultry, pets, and livestock.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1e40af',
        orientation: 'portrait-primary',
        scope: '/',
        lang: 'en',
        categories: ['medical', 'health', 'veterinary'],
        icons: [
            {
                src: '/icon.jpg',
                sizes: '192x192',
                type: 'image/jpeg',
                purpose: 'any'
            },
            {
                src: '/placeholder-logo.svg',
                sizes: '512x512',
                type: 'image/svg+xml',
                purpose: 'any'
            }
        ],
        screenshots: [
            {
                src: '/healthy-animals-cows-dogs-cats-farm-veterinary.jpg',
                sizes: '1280x720',
                type: 'image/jpeg',
                form_factor: 'wide',
                label: 'GP Pharma veterinary services'
            }
        ]
    }
}

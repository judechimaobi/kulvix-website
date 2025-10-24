import Hero from '@/components/home/Hero'
import Solutions from '@/components/home/Solutions'
import Mission from '@/components/home/Mission'
import CTA from '@/components/home/CTA'
import ProductBanner from '@/components/widgets/ProductBanner'
import PartnersCarousel from '@/components/widgets/PartnersCarousel'

export default function Home() {
  const partners = [
    { src: '/logo.png', alt: 'Google' },
    { src: '/logo-icon.png', alt: 'Microsoft' },
    { src: '/logo-name.png', alt: 'AWS' },
    { src: '/logos/meta.svg', alt: 'Meta' },
    { src: '/logos/shopify.svg', alt: 'Shopify' },
    { src: '/logos/vercel.svg', alt: 'Vercel' },
  ]
  return (
    <>
      <Hero />
      {/* <ProductBanner /> */}
      <Solutions />
      <Mission />
      {/* <PartnersCarousel logos={partners} speed={35} /> */}
      <CTA />
    </>
  )
}

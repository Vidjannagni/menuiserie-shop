import Hero from '@/components/home/Hero'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import Craftsmanship from '@/components/home/Craftsmanship'
import Testimonials from '@/components/home/Testimonials'

// Les meubles mis en avant viennent du catalogue géré dans /admin
export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Craftsmanship />
      <Testimonials />
    </>
  )
}

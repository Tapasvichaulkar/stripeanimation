import ProductGrid from '@/components/about/browse'

import Footerabout from '@/components/about/footerabout'
import Gap from '@/components/about/gap'
import HeroSection from '@/components/about/hero'
import React from 'react'

export default function page() {
  return (
    <div>
      <HeroSection />
      <Gap />
      
      <ProductGrid />
      <Footerabout />
    </div>
  )
}

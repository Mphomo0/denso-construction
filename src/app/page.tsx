import { HeroSection } from '@/components/home/hero-section'
import { ServicesPreview } from '@/components/home/services-preview'
import { WhyUs } from '@/components/home/why-us'
import { ProjectShowcase } from '@/components/home/project-showcase'
import { Testimonials } from '@/components/home/testimonials'
import { CTASection } from '@/components/home/cta-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WhyUs />
      <ProjectShowcase />
      <Testimonials />
      <CTASection />
    </>
  )
}

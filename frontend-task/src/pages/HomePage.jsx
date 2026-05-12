import { PageTransition } from '../animations'
import {
  HeroSection,
  FeaturedMeals,
  CategoriesSection,
  WhyChooseUs,
  TestimonialsSection,
  FooterCTASection,
} from '../components/home'

export function HomePage() {
  return (
    <PageTransition transitionKey="home">
      <div className="overflow-x-hidden">
        <HeroSection />
        <FeaturedMeals />
        <CategoriesSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <FooterCTASection />
      </div>
    </PageTransition>
  )
}

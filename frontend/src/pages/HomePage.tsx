import HeroBanner from '../components/HeroBanner';
import FeaturedCategories from '../components/FeaturedCategories';
import BenefitsSection from '../components/BenefitsSection';
import BestsellersSection from '../components/BestsellersSection';
import PromotionalBanner from '../components/PromotionalBanner';
import AthletesStrip from '../components/AthletesStrip';

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCategories />
      <BenefitsSection />
      <BestsellersSection />
      <PromotionalBanner />
      <AthletesStrip />
    </>
  );
}

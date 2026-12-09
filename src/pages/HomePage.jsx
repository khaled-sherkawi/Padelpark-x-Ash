// Homepage: each block of the page is its own section component in components/home
import PageLayout from '../components/layout/PageLayout.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import EventsSection from '../components/home/EventsSection.jsx'
import PopularCupsSection from '../components/home/PopularCupsSection.jsx'
import ConnectSection from '../components/home/ConnectSection.jsx'
import LoyaltySection from '../components/home/LoyaltySection.jsx'
import RewardsSection from '../components/home/RewardsSection.jsx'
import FindMatchSection from '../components/home/FindMatchSection.jsx'
import AboutSection from '../components/home/AboutSection.jsx'
import ReviewsSection from '../components/home/ReviewsSection.jsx'
import GallerySection from '../components/home/GallerySection.jsx'
import ContactSection from '../components/home/ContactSection.jsx'

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <EventsSection />
      <PopularCupsSection />
      <ConnectSection />
      <LoyaltySection />
      <RewardsSection />
      <FindMatchSection />
      <AboutSection />
      <ReviewsSection />
      <GallerySection />
      <ContactSection />
    </PageLayout>
  )
}

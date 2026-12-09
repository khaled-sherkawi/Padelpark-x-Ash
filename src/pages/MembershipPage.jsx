// Membership: why join, the three plans, the club in two photos, FAQ, and a last call to join
import BenefitsSection from '../components/membership/BenefitsSection.jsx'
import FaqSection from '../components/membership/FaqSection.jsx'
import JoinBanner from '../components/membership/JoinBanner.jsx'
import MembershipHero from '../components/membership/MembershipHero.jsx'
import OneClubSection from '../components/membership/OneClubSection.jsx'
import PlansSection from '../components/membership/PlansSection.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'

export default function MembershipPage() {
  return (
    <PageLayout>
      <MembershipHero />
      <BenefitsSection />
      <PlansSection />
      <OneClubSection />
      <FaqSection />
      <JoinBanner />
    </PageLayout>
  )
}

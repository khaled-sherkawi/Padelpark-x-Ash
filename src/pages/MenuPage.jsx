// Ash Lounge menu: every drink can be added to the order, which is checked out from "My order"
import HotDrinksSection from '../components/menu/HotDrinksSection.jsx'
import IcedLatteSection from '../components/menu/IcedLatteSection.jsx'
import MenuHero from '../components/menu/MenuHero.jsx'
import MenuIntro from '../components/menu/MenuIntro.jsx'
import RefreshersSection from '../components/menu/RefreshersSection.jsx'
import ShakesSection from '../components/menu/ShakesSection.jsx'
import ShishaSection from '../components/menu/ShishaSection.jsx'
import SmoothiesSection from '../components/menu/SmoothiesSection.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'

export default function MenuPage() {
  return (
    <PageLayout>
      <MenuHero />
      <MenuIntro />
      <IcedLatteSection />
      <HotDrinksSection />
      <ShakesSection />
      <RefreshersSection />
      <SmoothiesSection />
      <ShishaSection />
    </PageLayout>
  )
}

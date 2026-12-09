// Profile: account details and stamps, loyalty points and rewards, membership and account rows
import AccountPanel from '../components/profile/AccountPanel.jsx'
import LoyaltySection from '../components/profile/LoyaltySection.jsx'
import SubscriptionsSection from '../components/profile/SubscriptionsSection.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'
import styles from './ProfilePage.module.css'

export default function ProfilePage() {
  return (
    <PageLayout className={styles.page}>
      <AccountPanel />
      <LoyaltySection />
      <SubscriptionsSection />
    </PageLayout>
  )
}

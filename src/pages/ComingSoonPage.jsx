// Placeholder for pages that are designed but not built yet (Events and any unknown address)
import { useLocation } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout.jsx'
import Button from '../components/ui/Button.jsx'
import styles from './ComingSoonPage.module.css'

const PAGE_NAMES = { '/events': 'Events', '/faq': 'FAQ & policies' }

export default function ComingSoonPage() {
  const { pathname } = useLocation()
  return (
    <PageLayout className={styles.page}>
      <h1 className={styles.title}>{PAGE_NAMES[pathname] || 'This page'}</h1>
      <p className={styles.text}>Coming soon. This page is next on the build list.</p>
      <Button to="/">Back to Home</Button>
    </PageLayout>
  )
}
